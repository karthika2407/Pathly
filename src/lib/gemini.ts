export const DEFAULT_GEMINI_MODEL = "gemini-3.5-flash-lite";

interface GeminiPart {
  text?: string;
  thought?: boolean;
}

interface GeminiResponse {
  modelVersion?: string;
  candidates?: Array<{
    content?: {
      parts?: GeminiPart[];
    };
  }>;
  error?: {
    message?: string;
  };
}

export interface GeminiCallOptions {
  systemPrompt: string;
  contents: Array<{
    role: "user" | "model";
    parts: Array<{ text: string }>;
  }>;
  maxOutputTokens?: number;
  responseMimeType?: "text/plain" | "application/json";
  timeoutMs?: number;
}

export interface GeminiCallResult {
  ok: true;
  text: string;
  model: string;
}

export interface GeminiCallError {
  ok: false;
  status: number;
  code: "NOT_CONFIGURED" | "UPSTREAM_ERROR" | "EMPTY_RESPONSE" | "NETWORK_ERROR";
  error: string;
}

export async function callGemini(
  options: GeminiCallOptions,
): Promise<GeminiCallResult | GeminiCallError> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return {
      ok: false,
      status: 503,
      code: "NOT_CONFIGURED",
      error:
        "Gemini API is not configured. Add GEMINI_API_KEY to .env.local (server-side only) and restart the server.",
    };
  }

  const model = (process.env.GEMINI_MODEL?.trim() || DEFAULT_GEMINI_MODEL).replace(
    /^models\//,
    "",
  );

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: options.systemPrompt }],
        },
        contents: options.contents,
        generationConfig: {
          maxOutputTokens: options.maxOutputTokens ?? 900,
          ...(options.responseMimeType
            ? { responseMimeType: options.responseMimeType }
            : {}),
        },
      }),
      signal: AbortSignal.timeout(options.timeoutMs ?? 25000),
    });

    if (!response.ok) {
      const errorData = (await response.json().catch(() => null)) as GeminiResponse | null;
      const status =
        response.status === 400 ||
        response.status === 401 ||
        response.status === 403 ||
        response.status === 404 ||
        response.status === 429
          ? response.status
          : 502;
      return {
        ok: false,
        status,
        code: "UPSTREAM_ERROR",
        error: errorData?.error?.message ?? "Gemini API request failed.",
      };
    }

    const data = (await response.json()) as GeminiResponse;
    const parts = data.candidates?.[0]?.content?.parts ?? [];
    const text = parts
      .filter((part) => !part.thought && typeof part.text === "string")
      .map((part) => part.text ?? "")
      .join("\n\n")
      .trim();

    if (!text) {
      return {
        ok: false,
        status: 502,
        code: "EMPTY_RESPONSE",
        error: "Gemini returned an empty response.",
      };
    }

    return {
      ok: true,
      text,
      model: data.modelVersion ?? model,
    };
  } catch {
    return {
      ok: false,
      status: 502,
      code: "NETWORK_ERROR",
      error: "Could not reach the Gemini API from the server.",
    };
  }
}
