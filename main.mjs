// Shim so the entry also runs under plain Node ESM: the real program is
// main.ts, which Node's built-in type stripping executes directly.
import "./main.ts";
