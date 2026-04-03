import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
  dangerouslyAllowBrowser: true,
});

export async function analyzeCompatibility(answers, questions) {
  const formattedAnswers = questions.map(q => {
    const answer = answers[q.id];
    if (q.type === 'slider') {
      return `${q.text}\nAnswer: ${answer}/10 (${q.minLabel} → ${q.maxLabel})`;
    }
    return `${q.text}\nAnswer: ${answer}`;
  }).join('\n\n');

  const prompt = `You are an expert romantic compatibility analyst with deep insight into psychology, attachment theory, and human connection.

Based on these 37 answers from a compatibility questionnaire, identify exactly 3 distinct romantic match archetypes — types of people who would be an exceptional match for this person.

QUESTIONNAIRE ANSWERS:
${formattedAnswers}

Respond ONLY with a valid JSON array (no markdown, no explanation) containing exactly 3 archetype objects. Each object must have:
- "name": a bold, evocative 2-4 word archetype name (e.g., "The Grounded Visionary", "The Quiet Romantic", "The Free Spirit")
- "tags": exactly 4 short trait tags (1-3 words each)
- "explanation": exactly 2 sentences — one describing who they are, one describing why this match works specifically for this person
- "where": a list of exactly 3 concrete, specific places/ways to meet them in real life (be specific and creative, not generic)
- "compatibility": a percentage number (75-99) representing match strength
- "accent": one of these hex colors: "#a78bfa", "#e07b9b", "#f59e6b", "#60a5fa", "#34d399"

Rules:
- Make archetypes distinct — no overlap in personality type
- Explanation must feel personal and specific to this person's answers, not generic
- Where-to-meet suggestions must be genuinely actionable and specific
- Tone: confident, warm, not therapy-speak

Return only the JSON array.`;

  const response = await client.messages.create({
    model: 'claude-opus-4-6',
    max_tokens: 2000,
    messages: [{ role: 'user', content: prompt }],
  });

  const raw = response.content[0].text.trim();
  // Strip markdown code fences if present (```json ... ``` or ``` ... ```)
  const text = raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
  return JSON.parse(text);
}
