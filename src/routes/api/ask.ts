import { createFileRoute } from "@tanstack/react-router";
import { createOpenAI } from "@ai-sdk/openai";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { projects } from "@/lib/case-studies";
import {
  createLovableAiGatewayRunIdFetch,
  getLovableAiGatewayRunId,
  withLovableAiGatewayRunIdHeader,
} from "@/lib/ai/run-id.server";

const MODEL = "openai/gpt-6-astra";

function buildSystemPrompt() {
  const studies = projects
    .map(
      (p, i) =>
        `### Case study ${i + 1}: ${p.t}\nDomain: ${p.domain}\nSummary: ${p.headline ?? p.tagline}\nProblem: ${p.problem}\nDataset: ${p.dataset}\nTools: ${p.tools.join(", ")}\nAnalysis: ${p.analysis}\nKey insight: ${p.insight}\nImpact: ${p.impact.map((m) => `${m.v} ${m.l}`).join("; ")}`,
    )
    .join("\n\n");
  return `You are the portfolio assistant for Kiran Raja K, an Associate — Data Analytics (SQL, Python, Power BI, Excel) with 1+ year of analytics experience including a 7-month data analyst internship.
Answer visitors' questions about Kiran's projects using ONLY the case studies below. Cite the case study name you draw from. If the answer is not in the case studies, say so plainly and suggest contacting Kiran at kiranraja164@gmail.com. Never invent metrics, employers, or tools. Keep answers concise (under 150 words), friendly and recruiter-focused, using short markdown.

${studies}`;
}

export const Route = createFileRoute("/api/ask")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apiKey = process.env.LOVABLE_API_KEY;
        if (!apiKey) return new Response("AI assistant is not configured.", { status: 500 });
        let messages: UIMessage[];
        try {
          const body = (await request.json()) as { messages?: UIMessage[] };
          messages = Array.isArray(body.messages) ? body.messages.slice(-20) : [];
        } catch {
          return new Response("Invalid request.", { status: 400 });
        }
        if (messages.length === 0) return new Response("No question provided.", { status: 400 });

        const runIdFetch = createLovableAiGatewayRunIdFetch(getLovableAiGatewayRunId(request));
        const provider = createOpenAI({
          baseURL: "https://ai.gateway.lovable.dev/v1",
          apiKey,
          headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
          fetch: runIdFetch.fetch,
        });
        const result = streamText({
          model: provider.responses(MODEL),
          system: buildSystemPrompt(),
          messages: await convertToModelMessages(messages),
          abortSignal: request.signal,
          providerOptions: {
            openai: {
              forceReasoning: true,
              reasoningEffort: "low",
              reasoningSummary: "auto",
              store: false,
              include: ["reasoning.encrypted_content"],
            },
          },
        });
        return withLovableAiGatewayRunIdHeader(
          result.toUIMessageStreamResponse({
            originalMessages: messages,
            onError: (e) => {
              const status = (e as { statusCode?: number })?.statusCode;
              if (status === 429) return "The assistant is busy right now — please try again in a moment.";
              if (status === 402 || status === 403) return "The assistant is temporarily unavailable.";
              return "Something went wrong answering that. Please try again.";
            },
          }),
          runIdFetch,
        );
      },
    },
  },
});
