import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || '',
  baseURL: 'https://api.deepseek.com/v1',
});

export async function generateHashtags(params: {
  postContent: string;
  platform: string;
  goal: string;
  competitorHashtags: string;
  numberOfHashtags: string;
}) {
  const { postContent, platform, goal, competitorHashtags, numberOfHashtags } = params;

  const prompt = `You are a social media marketing expert. Generate an optimized hashtag strategy.

**Post Content/Topic:** ${postContent}
**Platform:** ${platform}
**Post Goal:** ${goal}
**Competitor Hashtags Used:** ${competitorHashtags || 'None specified'}
**Number of Hashtags Desired:** ${numberOfHashtags}

Provide:
1. A table of ${numberOfHashtags} hashtags organized by category (Trending, Niche, Branded)
2. Estimated reach for each hashtag (Low / Medium / High)
3. Optimal number of hashtags recommendation for ${platform}
4. Banned or flagged hashtag warnings
5. Best practices for ${platform} hashtag usage

Format your response using markdown tables and headings.`;

  const response = await client.chat.completions.create({
    model: 'deepseek-chat',
    messages: [
      {
        role: 'system',
        content: `You are a social media marketing expert specializing in hashtag strategies for Instagram, Twitter/X, LinkedIn, and TikTok.`,
      },
      { role: 'user', content: prompt },
    ],
    temperature: 0.75,
    max_tokens: 2000,
  });

  return response.choices[0].message.content || 'No response generated.';
}
