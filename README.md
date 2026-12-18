# chat-redirect

Cloudflare Worker that 301-redirects https://chat.xcf.ai/* to https://jschat.xcf.ai/* (path and query preserved).
The old self-hosted Swift chat server was replaced by the pure-JavaScript jschat.xcf.ai.

Deploy: `npx wrangler deploy`
