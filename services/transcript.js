const { YoutubeTranscript } = require("youtube-transcript");

function extractVideoId(url) {
    const patterns = [
        /(?:v=)([A-Za-z0-9_-]{11})/,
        /youtu\.be\/([A-Za-z0-9_-]{11})/,
        /shorts\/([A-Za-z0-9_-]{11})/
    ];

    for (const pattern of patterns) {
        const match = url.match(pattern);

        if (match) {
            return match[1];
        }
    }

    return null;
}

async function getTranscript(url) {
    const videoId = extractVideoId(url);

    if (!videoId) {
        throw new Error("Invalid YouTube URL");
    }

    const transcriptItems = await YoutubeTranscript.fetchTranscript(videoId);

    if (!transcriptItems || transcriptItems.length === 0) {
        throw new Error("Transcript unavailable");
    }

    const transcript = transcriptItems
        .map(item => item.text)
        .join(" ");

    return {
        videoId,
        transcript
    };
}

module.exports = {
    getTranscript
};