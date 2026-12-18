// Redirect chat.xcf.ai (old self-hosted chat) to jschat.xcf.ai, keeping path and query.
export default {
  fetch(request) {
    const url = new URL(request.url);
    url.protocol = 'https:';
    url.hostname = 'jschat.xcf.ai';
    url.port = '';
    return Response.redirect(url.toString(), 301);
  },
};
