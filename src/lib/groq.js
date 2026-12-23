export async function analyzeTranscript(transcript, apiKey) {
  const systemPrompt = `You are an expert communication coach and speech analyzer. 
Analyze the provided transcript of a self-introduction. 
Provide a strict JSON response (do not include markdown block formatting, just the raw JSON object) matching exactly this schema:
{
  "grammar_score": <number 0-100>,
  "vocabulary_score": <number 0-100>,
  "structural_clarity": <number 0-100>,
  "language_confidence": <number 0-100>,
  "feedback": [
    {
      "type": "strength" | "hedging" | "improvement",
      "text": "<specific actionable tip or observation>"
    }
  ]
}

Ensure the feedback array contains 3 to 5 specific, actionable points. Focus on the actual text provided.`;

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: transcript }
        ],
        response_format: { type: "json_object" },
        temperature: 0.1
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `API Error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0].message.content;
    
    try {
      return JSON.parse(content);
    } catch (parseError) {
      throw new Error("Failed to parse the analysis result. The AI returned an invalid format.");
    }
    
  } catch (error) {
    throw new Error(error.message || "Failed to connect to Groq API.");
  }
}

export async function transcribeAudioFile(file, apiKey) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('model', 'whisper-large-v3-turbo');
  // whisper-large-v3 can also be used, but turbo is fast. We will use whisper-large-v3 as instructed previously or whisper-large-v3-turbo. 

  try {
    const response = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`
      },
      body: formData
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `Whisper API Error: ${response.status}`);
    }

    const data = await response.json();
    return data.text;
  } catch (error) {
    throw new Error(error.message || "Failed to transcribe audio via Groq Whisper API.");
  }
}
