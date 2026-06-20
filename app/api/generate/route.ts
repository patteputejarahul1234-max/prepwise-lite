import { NextResponse } from 'next/server';
import { Groq } from 'groq-sdk';
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
export async function POST(req: Request) {
const { subject, topics, date } = await req.json();
const completion = await groq.chat.completions.create({
    messages: [
    {
        role: "user",
        content: `Create a study plan for ${subject} covering ${topics} to be finished by ${date}.`,
    },
    ],
    model: "llama-3.1-8b-instant",
});
return NextResponse.json({ plan: completion.choices[0]?.message?.content });
}