import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Order from '../models/order.js';
import Product from '../models/product.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rapidMinerCsvPath = path.join(__dirname, '../data/recommendations.csv.csv');

function getRapidMinerCategoryScores() {
    let csv;
    try {
        csv = fs.readFileSync(rapidMinerCsvPath, 'utf8');
    } catch {
        return new Map();
    }
    const rows = csv.trim().split(/\r?\n/).slice(1);
    const scores = new Map();

    for (const row of rows) {
        const [, , category, rawScore] = row.split(';').map(value => value.replace(/"/g, '').trim());
        const score = Number(rawScore);
        if (!category || !Number.isFinite(score)) continue;
        const key = category.toLowerCase();
        const current = scores.get(key) || { total: 0, count: 0 };
        current.total += score;
        current.count += 1;
        scores.set(key, current);
    }

    return new Map([...scores].map(([category, value]) => [category, value.total / value.count]));
}

export async function getPersonalizedRecommendations(userId) {
    const [orders, products] = await Promise.all([
        Order.find({ user: userId }).select('products').populate('products.product', 'category'),
        Product.find({ stock: { $gt: 0 } })
    ]);

    const purchasedCategoryCounts = new Map();
    const purchasedProductIds = new Set();
    for (const order of orders) {
        for (const item of order.products) {
            const product = item.product;
            if (!product) continue;
            purchasedProductIds.add(product._id.toString());
            const category = product.category.toLowerCase();
            purchasedCategoryCounts.set(category, (purchasedCategoryCounts.get(category) || 0) + item.quantity);
        }
    }

    const modelScores = getRapidMinerCategoryScores();
    const highestModelScore = Math.max(...modelScores.values(), 1);
    const rank = product => {
        const category = product.category.toLowerCase();
        const modelScore = modelScores.get(category) || 0;
        const historyBoost = (purchasedCategoryCounts.get(category) || 0) * highestModelScore;
        return modelScore + historyBoost;
    };

    const unpurchased = products.filter(product => !purchasedProductIds.has(product._id.toString()));
    const candidates = unpurchased.length ? unpurchased : products;
    const recommendations = candidates
        .map(product => ({ product, score: rank(product) }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 5)
        .map(({ product, score }) => ({ ...product.toObject(), recommendationScore: Number(score.toFixed(2)) }));

    return {
        recommendations,
        recommendationEngine: 'RapidMiner category scores + purchase history'
    };
}
