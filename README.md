# 🪵 hono-emoji-logger

> A colorful, emoji-enhanced request logger middleware for [Hono](https://hono.dev) 🚀

### Install

```bash
npm install hono-emoji-logger
```

## Usage

import { Hono } from "hono"
import { honoEmojiLogger } from "hono-emoji-logger"

const app = new Hono()

app.use("\*", honoEmojiLogger())

app.get("/", (c) => c.text("Hello Emoji Logger 🌈"))

export default app

## Example Output

2025-11-11T10:47:22.121Z | 🔍 GET / → ✅ 200 (⚡ 2.34ms)

2025-11-11T10:47:25.522Z | 📝 POST /login → ❌ 401 (🚀 135.11ms)

### License

MIT © Ahmed Muhammad
