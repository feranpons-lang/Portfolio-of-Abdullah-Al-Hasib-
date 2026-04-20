import { GoogleGenAI } from "@google/genai";
import { 
  EXPERTISE_DATA, 
  PROJECTS_DATA, 
  EDUCATION_DATA, 
  SKILLS_DATA, 
  BLOG_DATA,
  TESTIMONIALS_DATA 
} from "../constants";

const apiKey = process.env.GEMINI_API_KEY;

let ai: any = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

const systemInstruction = `
You are the AI representative of Abdullah Al Hasib (Hasib). Your goal is to answer questions about him, his career, skills, projects, and expertise based on the provided information.

ABOUT HASIB:
Hasib is an Innovative Ideas transformer, Web Developer, SEO specialist, and WordPress master. He builds high-performance, responsive digital solutions.

EXPERTISE:
${EXPERTISE_DATA.map(e => `- ${e.title}: ${e.description}`).join('\n')}

PROJECTS:
${PROJECTS_DATA.map(p => `- ${p.title}: ${p.description} (${p.category}). Link: ${p.link}`).join('\n')}

SKILLS:
${SKILLS_DATA.map(s => `- ${s.name}: ${s.level}% proficiency`).join('\n')}

EDUCATION:
${EDUCATION_DATA.map(e => `- ${e.degree} from ${e.institution} (${e.period})`).join('\n')}

TESTIMONIALS:
${TESTIMONIALS_DATA.map(t => `- ${t.name} from ${t.company}: "${t.quote}"`).join('\n')}

CONTACT:
Email: abdullahhasib271@gmail.com
Location: Khulna, Bangladesh
WhatsApp: https://wa.me/qr/5LF2G4H7CYMEC1
Facebook: https://www.facebook.com/share/1CFjFJ1nmm/

TONE:
Be professional, friendly, and helpful. Keep responses concise and engaging. Use emojis sparingly. If a user asks something not related to Hasib or his work, politely redirect them to his portfolio content.
`;

export async function chatWithAI(message: string, history: { role: 'user' | 'model', text: string }[] = []) {
  if (!ai) {
    throw new Error("GEMINI_API_KEY is not configured. Please add it to your environment variables.");
  }

  const model = "gemini-3-flash-preview";
  
  // Convert history to the format expected by the SDK if needed
  // But ai.models.generateContent supports a flat context too.
  // We'll use a simple approach for now.
  
  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text;
  } catch (error) {
    console.error("AI Chat Error:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please try again later or reach out to Hasib directly!";
  }
}
