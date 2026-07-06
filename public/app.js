const summarizeBtn =
    document.getElementById("summarizeBtn");

const youtubeUrl =
    document.getElementById("youtubeUrl");

const loading =
    document.getElementById("loading");

const results =
    document.getElementById("results");

const errorBox =
    document.getElementById("errorBox");

const videoId =
    document.getElementById("videoId");

const summary =
    document.getElementById("summary");

const transcript =
    document.getElementById("transcript");

const copyBtn =
    document.getElementById("copyBtn");

const downloadBtn =
    document.getElementById("downloadBtn");

let latestSummary = "";

summarizeBtn.addEventListener(
    "click",
    async () => {

        errorBox.classList.add("hidden");
        results.classList.add("hidden");

        loading.classList.remove("hidden");

        try {

            const response =
                await fetch(
                    "/api/summarize",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({
                            url:
                                youtubeUrl.value
                        })
                    }
                );

            const data =
                await response.json();

            loading.classList.add("hidden");

            if (!data.success) {
                throw new Error(
                    data.error
                );
            }

            latestSummary =
                data.data.summary;

            videoId.textContent =
                data.data.videoId;

            summary.textContent =
                data.data.summary;

            transcript.textContent =
                data.data.transcript;

            results.classList.remove(
                "hidden"
            );

        } catch (error) {

            loading.classList.add("hidden");

            errorBox.textContent =
                error.message;

            errorBox.classList.remove(
                "hidden"
            );
        }
    }
);

copyBtn.addEventListener(
    "click",
    async () => {

        await navigator.clipboard.writeText(
            latestSummary
        );

        alert("Copied");
    }
);

downloadBtn.addEventListener(
    "click",
    () => {

        const blob =
            new Blob(
                [latestSummary],
                {
                    type:
                        "text/markdown"
                }
            );

        const url =
            URL.createObjectURL(blob);

        const a =
            document.createElement("a");

        a.href = url;

        a.download =
            "crib-summary.md";

        a.click();

        URL.revokeObjectURL(url);
    }
);