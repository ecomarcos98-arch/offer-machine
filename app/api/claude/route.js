import { NextResponse } from "next/server";

export const maxDuration = 60;

const GEMINI_MODEL = "gemini-2.5-flash";

export async function POST(request) {
  try {
    const body = await request.json();

    const apiKey = body.apiKey;
    if (!apiKey) {
      return NextResponse.json(
        { error: { message: "API key de Gemini requerida." } },
        { status: 401 }
      );
    }

    if (!body.messages || !Array.isArray(body.messages)) {
      return NextResponse.json(
        { error: { message: "Missing or invalid 'messages' field" } },
        { status: 400 }
      );
    }

    // Convert from our internal format to Gemini format
    const contents = [];
    const systemParts = [];

    // Handle system instruction
    if (body.system) {
      systemParts.push({ text: body.system });
    }

    // Convert messages to Gemini contents format
    for (const msg of body.messages) {
      const role = msg.role === "assistant" ? "model" : "user";
      const parts = [];

      if (typeof msg.content === "string") {
        parts.push({ text: msg.content });
      } else if (Array.isArray(msg.content)) {
        // Handle multimodal content (PDF + text)
        for (const block of msg.content) {
          if (block.type === "text") {
            parts.push({ text: block.text });
          } else if (block.type === "document" && block.source?.type === "base64") {
            parts.push({
              inline_data: {
                mime_type: block.source.media_type || "application/pdf",
                data: block.source.data,
              },
            });
          }
        }
      }

      if (parts.length > 0) {
        contents.push({ role, parts });
      }
    }

    const geminiBody = {
      contents,
      generationConfig: {
        maxOutputTokens: body.max_tokens || 4096,
        temperature: 1.0,
      },
    };

    // Add system instruction if present
    if (systemParts.length > 0) {
      geminiBody.system_instruction = { parts: systemParts };
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(geminiBody),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      if (response.status === 400 && errorData?.error?.message?.includes("API key")) {
        return NextResponse.json(
          { error: { message: "API key de Gemini inválida. Consíguela en aistudio.google.com/apikey" } },
          { status: 401 }
        );
      }
      return NextResponse.json(
        { error: { message: errorData?.error?.message || `Gemini API error: ${response.status}` } },
        { status: response.status }
      );
    }

    const data = await response.json();

    // Convert Gemini response to our internal format (similar to Anthropic's)
    const textParts = data?.candidates?.[0]?.content?.parts || [];
    const textContent = textParts
      .filter((p) => p.text)
      .map((p) => ({ type: "text", text: p.text }));

    return NextResponse.json({ content: textContent });
  } catch (error) {
    console.error("API route error:", error);
    return NextResponse.json(
      { error: { message: error.message || "Internal server error" } },
      { status: 500 }
    );
  }
}
