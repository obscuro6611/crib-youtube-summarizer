const express = require("express");

const {
    getTranscript
} = require("../services/transcript");

const {
    summarizeTranscript
} = require("../services/ollama");

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const { url } = req.body;

        if (!url) {
            return res.status(400).json({
                success: false,
                error: "URL is required"
            });
        }

        const transcriptData =
            await getTranscript(url);

        const summary =
            await summarizeTranscript(
                transcriptData.transcript
            );

        return res.json({
            success: true,
            data: {
                videoId: transcriptData.videoId,
                summary,
                transcript:
                    transcriptData.transcript
            }
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

module.exports = router;