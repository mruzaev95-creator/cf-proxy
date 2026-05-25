export default {
  async fetch(request) {
    const url = new URL(request.url);
    let target = url.pathname.substring(1);
    
    if (!target) {
      return new Response("Use: " + url.href + "chat.openai.com", { status: 200 });
    }
    
    if (!target.startsWith("http")) {
      target = "https://" + target;
    }
    
    const newRequest = new Request(target, {
      method: request.method,
      headers: request.headers,
      body: request.method !== "GET" && request.method !== "HEAD" ? request.body : undefined,
    });
    
    return fetch(newRequest);
  },
};
