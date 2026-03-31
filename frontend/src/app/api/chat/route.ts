import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  if (!process.env.OPENAI_API_KEY) {
    // Return a mock simulated stream if no API key is provided
    const textEncoder = new TextEncoder();
    const simulatedResponse = "Hello! It looks like you haven't configured an OPENAI_API_KEY yet. " +
      "I am your mock AI Engineering Copilot. \n\n" +
      "If you had asked 'Design a URL shortener', I would tell you:\n" +
      "1. Use a highly available API gateway.\n" +
      "2. Store short-to-long mapping in PostgreSQL with a read-heavy cache (Redis).\n" +
      "3. Use a base62 encoded ID generator (e.g., Snowflake IDs) to assign short strings to URLs.\n\n" +
      "Add an OPENAI_API_KEY in your `.env.local` to talk to the real GPT-4o model!";

    
    const readable = new ReadableStream({
      async start(controller) {
        // Stream the text chunk by chunk to simulate AI typing
        const words = simulatedResponse.split(' ');
        for (const word of words) {
          controller.enqueue(textEncoder.encode(`0:"${word} "` + '\n'));
          await new Promise(r => setTimeout(r, 50));
        }
        controller.close();
      }
    });

    return new Response(readable, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  // Real OpenAI call if key is present
  const result = await streamText({
    model: openai('gpt-4o'),
    system: 'You are an expert AI Engineering System Design Copilot and DevOps Automator. ' +
            'You answer questions about system design, microservices, databases, and general architecture. ' +
            'You format responses cleanly with markdown and code snippets where appropriate.',
    messages,
  });

  return result.toDataStreamResponse();
}
