const color = {
    reset: "\x1b[0m",
    gray: "\x1b[90m",
    red: "\x1b[31m",
    green: "\x1b[32m",
    yellow: "\x1b[33m",
    blue: "\x1b[34m",
    cyan: "\x1b[36m",
    white: "\x1b[37m",
    bgRed: "\x1b[41m",
};
export const honoEmojiLogger = () => {
    return async (c, next) => {
        const start = performance.now();
        await next();
        const end = performance.now();
        const { method, url } = c.req;
        const status = c.res.status;
        const duration = (end - start).toFixed(2);
        const methodEmoji = method === "GET"
            ? "🔍"
            : method === "POST"
                ? "📝"
                : method === "PUT"
                    ? "♻️"
                    : method === "DELETE"
                        ? "🗑️"
                        : "⚙️";
        const methodColor = method === "GET"
            ? color.cyan
            : method === "POST"
                ? color.green
                : method === "PUT"
                    ? color.yellow
                    : method === "DELETE"
                        ? color.red
                        : color.white;
        let statusColor = color.green;
        let statusEmoji = "✅";
        if (status >= 500) {
            statusColor = color.bgRed + color.white;
            statusEmoji = "🔥";
        }
        else if (status >= 400) {
            statusColor = color.red;
            statusEmoji = "❌";
        }
        else if (status >= 300) {
            statusColor = color.yellow;
            statusEmoji = "➡️";
        }
        const speedEmoji = Number(duration) < 100 ? "⚡" : Number(duration) < 500 ? "🚀" : "🐢";
        console.log(`${color.gray}${new Date().toISOString()}${color.reset} | ` +
            `${methodColor}${methodEmoji} ${method}${color.reset} ` +
            `${color.blue}${url}${color.reset} ` +
            `→ ${statusColor}${statusEmoji} ${status}${color.reset} ` +
            `${color.gray}(${speedEmoji} ${duration}ms)${color.reset}`);
    };
};
export default honoEmojiLogger;
