export class AIService {
  private readonly apiKey = process.env.GEMINI_API_KEY || 'MOCK_KEY';

  public async parseLayout(imageBase64: string): Promise<any> {
    if (this.apiKey === 'MOCK_KEY') {
      // Return a simulated response for now so the UI can proceed without a real key
      return [
        { type: 'hero', config: { title: 'AI Generated Hero', subtitle: 'Mock subtitle' } },
        { type: 'text-block', config: { content: 'This layout was parsed by the AI Vision model.' } },
        { type: 'image-grid', config: { columns: 3 } }
      ];
    }

    try {
      // Generic fetch call to Gemini Vision REST endpoint
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro-vision:generateContent?key=${this.apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: 'Analyze this UI layout and extract the components into a JSON array mapping to [hero, text-block, image-grid, form]. Return strictly valid JSON array without markdown backticks.' },
                {
                  inline_data: {
                    mime_type: 'image/jpeg',
                    data: imageBase64
                  }
                }
              ]
            }
          ]
        })
      });

      if (!response.ok) {
        throw new Error('AI API Error: ' + response.statusText);
      }

      const data = await response.json();
      const rawText = data.candidates[0].content.parts[0].text;
      
      // Clean up potential markdown formatting from AI
      const cleanJson = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(cleanJson);
    } catch (error: any) {
      console.error('Failed to parse layout via AI:', error);
      throw new Error('AI Parsing failed: ' + error.message);
    }
  }
}
