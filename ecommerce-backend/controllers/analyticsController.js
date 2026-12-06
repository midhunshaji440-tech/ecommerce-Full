import { getPersonalizedRecommendations } from '../services/recommendationService.js';

export const getRecommendations = async (req, res) => {
    try {
        const result = await getPersonalizedRecommendations(req.user.id);
        res.status(200).json({
            message: 'Product recommendations generated successfully',
            ...result
        });
    } catch (error) {
        res.status(500).json({
            message: 'Failed to generate recommendations',
            error: error.message
        });
    }
};
