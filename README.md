# CRIB

Turn any YouTube video into a structured knowledge brief using local AI.

---

## Features

- Paste a YouTube URL
- Retrieve transcript automatically
- Generate AI summary using Ollama
- Copy summary to clipboard
- Download summary as Markdown
- View full transcript on demand

---

## Requirements

- Node.js 22+
- Ollama installed
- A local model available

Recommended:

```bash
ollama pull qwen3:8b
```

---

## Installation

Clone repository:

```bash
git clone <repository-url>
cd crib
```

Install dependencies:

```bash
npm install
```

Create:

```text
.env
```

Contents:

```env
PORT=3000
OLLAMA_HOST=http://localhost:11434
OLLAMA_MODEL=qwen3:8b
```

---

## Running

Start Ollama.

Verify:

```bash
ollama list
```

Start CRIB:

```bash
npm start
```

Open:

```text
http://localhost:3000
```

---

## API

### Health Check

GET

```text
/api/health
```

Returns:

```json
{
  "status": "ok",
  "model": "qwen3:8b"
}
```

---

### Summarize Video

POST

```text
/api/summarize
```

Body:

```json
{
  "url": "https://www.youtube.com/watch?v=VIDEO_ID"
}
```

---

## Project Structure

```text
crib/

├── package.json
├── server.js

├── routes/
│   └── summarize.js

├── services/
│   ├── transcript.js
│   └── ollama.js

├── prompts/
│   └── summary.txt

├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js

└── README.md
```

---

## Known Limitations

- Requires transcripts to be available.
- Some age-restricted videos may fail.
- Very large transcripts can take longer to summarize.
- Local model performance depends on hardware.

---

## License

MIT