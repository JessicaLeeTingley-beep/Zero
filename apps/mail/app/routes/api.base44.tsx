import { json } from "@remix-run/node";
import type { ActionFunctionArgs } from "@remix-run/node";

// Base44 Email API Integration
// This endpoint allows Base44 website to send emails via Zero email service

export async function action({ request }: ActionFunctionArgs) {
  // Verify CORS for Base44
  const origin = request.headers.get("origin");
  const allowedOrigins = [
    "https://base44.ai",
    "https://www.base44.ai",
    "http://localhost:3000", // for development
  ];

  if (origin && !allowedOrigins.includes(origin)) {
    return new Response("Forbidden", { status: 403 });
  }

  try {
    const { method } = request;
    
    if (method !== "POST") {
      return json({ error: "Method not allowed" }, { status: 405 });
    }

    const body = await request.json();
    const { action: emailAction, data } = body;

    // Handle different email actions from Base44
    switch (emailAction) {
      case "send":
        return await handleSendEmail(data);
      case "compose":
        return await handleComposeEmail(data);
      case "schedule":
        return await handleScheduleEmail(data);
      case "template":
        return await handleEmailTemplate(data);
      default:
        return json({ error: "Unknown action" }, { status: 400 });
    }
  } catch (error) {
    console.error("Base44 API error:", error);
    return json({ error: "Internal server error" }, { status: 500 });
  }
}

async function handleSendEmail(data: any) {
  const { to, subject, body, from = "jessicalee.tingley@newstoryschools.com" } = data;
  
  // Validate required fields
  if (!to || !subject || !body) {
    return json({ error: "Missing required fields: to, subject, body" }, { status: 400 });
  }

  // TODO: Integrate with your email sending service (Resend, Gmail API, etc.)
  // For now, return a mock response
  
  return json({
    success: true,
    message: "Email sent successfully",
    emailId: `zero-${Date.now()}`,
    from,
    to,
    subject,
    timestamp: new Date().toISOString(),
  });
}

async function handleComposeEmail(data: any) {
  const { recipient, context, aiAssist = true } = data;
  
  // TODO: Use AI to help compose email based on context
  // This could integrate with OpenAI to generate email content
  
  return json({
    success: true,
    draft: {
      to: recipient,
      subject: "Generated via Base44 AI",
      body: `Draft email generated for ${recipient} with context: ${context}`,
      aiGenerated: aiAssist,
    },
  });
}

async function handleScheduleEmail(data: any) {
  const { to: _to, subject: _subject, body: _body, scheduledTime } = data;
  
  // TODO: Implement email scheduling
  
  return json({
    success: true,
    scheduled: true,
    scheduledTime,
    emailId: `scheduled-${Date.now()}`,
  });
}

async function handleEmailTemplate(data: any) {
  const { templateName, variables } = data;
  
  // TODO: Handle email templates
  
  return json({
    success: true,
    template: templateName,
    renderedContent: `Template ${templateName} with variables: ${JSON.stringify(variables)}`,
  });
}

// Handle OPTIONS for CORS preflight
export async function loader({ request }: any) {
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: {
        "Access-Control-Allow-Origin": "https://base44.ai",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      },
    });
  }
  
  return json({ message: "Zero Email API for Base44", version: "1.0.0" });
}