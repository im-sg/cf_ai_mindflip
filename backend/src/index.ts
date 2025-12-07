import { Ai } from '@cloudflare/ai';

export interface Env {
  AI: any;
}

export default {
  async fetch(request: Request, env: Env) {
    // CORS Header Helper
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (request.method === 'GET') {
      return new Response("MindFlip Streaming Backend Active", { headers: corsHeaders });
    }

    if (request.method === 'POST') {
      const ai = new Ai(env.AI);
      const { topic, count } = await request.json() as { topic: string, count: number };

      // ⚡️ TRICK: Ask for "JSON Lines" (One object per line)
      // This is much easier to stream than a big array.
      const prompt = `
        Topic: "${topic}"
        Count: ${count}
        
        Generate ${count} flashcards. 
        Output ONLY valid JSON objects, one per line. 
        Do not wrap them in an array. Do not use markdown.
        
        Example format:
        {"q": "Question 1", "a": "Answer 1"}
        {"q": "Question 2", "a": "Answer 2"}
      `;

      try {
        // 1. Enable Streaming
        const stream = await ai.run('@cf/meta/llama-3-8b-instruct', {
          messages: [{ role: 'user', content: prompt }],
          stream: true, // <--- THIS IS KEY
        });

        // 2. Return the stream directly to the frontend
        return new Response(stream, {
          headers: { 
            "Content-Type": "text/event-stream", 
            ...corsHeaders 
          }
        });

      } catch (e) {
        return new Response(JSON.stringify({ error: (e as Error).message }), { 
          status: 500, headers: corsHeaders 
        });
      }
    }

    return new Response("Method not allowed", { status: 405 });
  }
};
