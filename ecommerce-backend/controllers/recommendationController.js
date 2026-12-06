import { getPersonalizedRecommendations } from '../services/recommendationService.js';

const getRecommendations = async (req, res) => {
    try {
        const result = await getPersonalizedRecommendations(req.user.id);
        res.status(200).json({
            success: true,
            userId: req.user.id,
            ...result
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Unable to generate recommendations',
            error: error.message
        });
    }
};

export { getRecommendations };
