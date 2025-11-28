import Groq from "groq-sdk";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req) {
  try {
    const body = await req.json();
    const { topic, tone, keywords, words } = body;

    const prompt = `
Write a ${words}-word, SEO-optimized article about:
"${topic}"

Tone: ${tone}
Keywords: ${keywords}

Requirements:
- Use clear headings (H2, H3)
- Use bullet points where needed
- Make it engaging and human-like
- Avoid repetition
`;
const completion = await client.chat.completions.create({
  model: "llama-3.3-70b-versatile",
  messages: [{ role: "user", content: prompt }],
  temperature: 0.75,
});

    

    return Response.json({
      content: completion.choices[0].message.content,
    });
  } catch (err) {
    console.error("Groq Error:", err);
    return Response.json({ error: "AI Error" }, { status: 500 });
  }
}
