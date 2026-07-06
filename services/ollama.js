const axios = require("axios");
const fs = require("fs");
const path = require("path");

const promptTemplate = fs.readFileSync(
    path.join(__dirname, "../prompts/summary.txt"),
    "utf8"
);

async function summarizeTranscript(transcript) {
    const host =
        process.env.OLLAMA_HOST ||
        "http://localhost:11434";

    const model =
        process.env.OLLAMA_MODEL ||
        "qwen3:8b";

    const prompt = `
${promptTemplate}

TRANSCRIPT:

${transcript}
`;

    try {
        const response = await axios.post(
            `${host}/api/generate`,
            {
                model,
                prompt,
                stream: false
            },
            {
                timeout: 300000
            }
        );

        return response.data.response;
    } catch (error) {
        if (error.response) {
            throw new Error(
                `Ollama error: ${error.response.status}`
            );
        }

        throw new Error(
            "Unable to reach Ollama"
        );
    }
}

module.exports = {
    summarizeTranscript
};