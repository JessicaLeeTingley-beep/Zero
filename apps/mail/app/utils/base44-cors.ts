// Base44 CORS Configuration
// Add this to your entry.server.tsx or create a middleware

export function handleCors(request: Request) {
  const origin = request.headers.get("origin");
  
  const allowedOrigins = [
    "https://base44.ai",
    "https://www.base44.ai",
    "http://localhost:3000", // for development
    "http://localhost:3001", // for Base44 development
  ];

  const corsHeaders = {
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With",
    "Access-Control-Max-Age": "86400",
  };

  if (origin && allowedOrigins.includes(origin)) {
    return {
      ...corsHeaders,
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Credentials": "true",
    };
  }

  return corsHeaders;
}