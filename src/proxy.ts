import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/** Next.js 16 `proxy` (formerly middleware) — handles locale routing. */
export default createMiddleware(routing);

export const config = {
  // Skip API, Next internals, Vercel internals and any file with an extension
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
