export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { links } = req.body;
  if (!links || !Array.isArray(links) || links.length === 0) {
    return res.status(400).json({ error: 'No links provided' });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'API key not configured' });
  }

  const prompt = `You are an expert learning coach. Analyze these URLs/topics and generate structured learning content.

Links/Topics: ${links.join(', ')}

Respond EXACTLY in this JSON format (no markdown, no extra text):
{
  "title": "Short catchy title for this learning session",
  "summary": "2-3 paragraph summary of the key knowledge from these sources",
  "flashcards": [
    {"q": "Question here?", "a": "Answer here"},
    {"q": "Question here?", "a": "Answer here"},
    {"q": "Question here?", "a": "Answer here"},
    {"q": "Question here?", "a": "Answer here"},
    {"q": "Question here?", "a": "Answer here"}
  ],
  "roadmap": [
    {"step": 1, "title": "Step title", "desc": "What to learn/do in this step"},
    {"step": 2, "title": "Step title", "desc": "What to learn/do in this step"},
    {"step": 3, "title": "Step title", "desc": "What to learn/do in this step"},
    {"step": 4, "title": "Step title", "desc": "What to learn/do in this step"},
    {"step": 5, "title": "Step title", "desc": "What to learn/do in this step"}
  ],
  "quiz": [
    {"q": "Quiz question?", "options": ["A) option", "B) option", "C) option", "D) option"], "answer": "A"},
    {"q": "Quiz question?", "options": ["A) option", "B) option", "C) option", "D) option"], "answer": "B"},
    {"q": "Quiz question?", "options": ["A) option", "B) option", "C) option", "D) option"], "answer": "C"}
  ],
  "tags": ["tag1", "tag2", "tag3"]
}`;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      return res.status(response.status).json({ error: err.error?.message || 'OpenAI error' });
    }

    const data = await response.json();
    const text = data.choices[0].message.content.trim();

    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0]);
      } else {
        return res.status(500).json({ error: 'Failed to parse AI response' });
      }
    }

    return res.status(200).json(parsed);
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Internal server error' });
  }
}
