import type { Context, Next } from "hono";
export declare const honoEmojiLogger: () => (c: Context, next: Next) => Promise<void>;
export default honoEmojiLogger;
