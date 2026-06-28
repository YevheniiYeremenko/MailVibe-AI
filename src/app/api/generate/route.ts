import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    
    // For MVP we might not enforce session to test it easier
    
    const body = await req.json();
    const { topic, tone, length } = body;

    if (!topic) {
      return NextResponse.json({ error: "Topic is required" }, { status: 400 });
    }

    const apiKey = process.env.OPENROUTER_API_KEY;

    if (apiKey) {
      // Real OpenRouter Integration
      const prompt = `You are an expert email copywriter.
IMPORTANT: Detect the language of the user's instructions and write the ENTIRE email in that same language. If the instructions are in Ukrainian, write in Ukrainian. If in English, write in English. Etc.

Write an email about: "${topic}". Tone: ${tone}. Length: ${length}.

You MUST respond ONLY with a valid JSON object matching this exact schema (no extra text, no markdown):
{
  "subject": "The email subject line",
  "headline": "A short, catchy headline for the email body (optional, but recommended)",
  "paragraphs": ["Paragraph 1 text", "Paragraph 2 text", "etc"],
  "call_to_action": "A short button text (optional, only if topic mentions a link or action)",
  "call_to_action_url": "The URL from the topic, if any (otherwise omit this field)",
  "footer_text": "Sign-off text appropriate for the language (e.g. Best regards, The Team)"
}
Return JUST the raw JSON string.`;
      
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "google/gemma-4-26b-a4b-it:free", // default fallback on openrouter
          messages: [{ role: "user", content: prompt }]
        })
      });

      if (!response.ok) {
        throw new Error(`OpenRouter API error: ${response.status}`);
      }

      const data = await response.json();
      let resultText = data.choices[0].message.content.trim();
      
      // Cleanup markdown block if AI adds it
      if (resultText.startsWith("\`\`\`json")) {
        resultText = resultText.replace(/^\`\`\`json/, "").replace(/\`\`\`$/, "").trim();
      } else if (resultText.startsWith("\`\`\`")) {
        resultText = resultText.replace(/^\`\`\`/, "").replace(/\`\`\`$/, "").trim();
      }

      let jsonResult;
      try {
        jsonResult = JSON.parse(resultText);
      } catch (e) {
        console.error("Failed to parse AI JSON:", resultText);
        throw new Error("AI returned invalid JSON format.");
      }

      return NextResponse.json({ result: jsonResult });
      
    } else {
      // Mock generation for MVP
      // Simulate delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockResult = {
        subject: `Following up: ${topic.substring(0, 30)}...`,
        headline: "Great news regarding our recent discussion!",
        paragraphs: [
          "I hope this email finds you well. I'm writing to you today regarding the following topic:",
          topic,
          `We aimed for a ${tone} tone and kept this relatively ${length}. We believe this will greatly impact our overall metrics.`,
          "Please let me know if you have any questions or need further details."
        ],
        call_to_action: "Review Details",
        footer_text: "Best regards,\nMailVibe AI (Mock Mode)"
      };

      return NextResponse.json({ result: mockResult });
    }

  } catch (error: any) {
    console.error("Generate API Error:", error);
    return NextResponse.json(
      { error: "Failed to generate email." },
      { status: 500 }
    );
  }
}
