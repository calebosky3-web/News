import OpenAI from "openai";

let openai: OpenAI | null = null;

function getOpenAI(): OpenAI {
  if (!openai) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error("OPENAI_API_KEY is not set");
    }
    openai = new OpenAI({ apiKey });
  }
  return openai;
}

export interface ContentAnalysis {
  quality_score: number;
  suggested_tags: string[];
  suggested_category: string;
  seo_title?: string;
  seo_description?: string;
  seo_keywords: string[];
  content_flags: {
    spam: boolean;
    toxic: boolean;
    low_quality: boolean;
    inappropriate: boolean;
  };
  readability_score: number;
  suggestions: string[];
}

export interface CommentAnalysis {
  is_spam: boolean;
  is_toxic: boolean;
  is_inappropriate: boolean;
  confidence: number;
  reason?: string;
}

export async function analyzeContent(title: string, content: string, category?: string): Promise<ContentAnalysis> {
  try {
    // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
    const response = await getOpenAI().chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: `You are an AI content analyst specializing in African news, blogs, and biographical content. 
          Analyze the provided content and return a JSON response with quality assessment, SEO suggestions, and content moderation flags.
          Focus on relevance to African audiences and cultural sensitivity.`,
        },
        {
          role: "user",
          content: `Analyze this content:
          Title: ${title}
          Content: ${content}
          Current Category: ${category || "Not specified"}
          
          Provide analysis in the following JSON format:
          {
            "quality_score": number (1-10),
            "suggested_tags": ["tag1", "tag2"],
            "suggested_category": "category name",
            "seo_title": "optimized title",
            "seo_description": "meta description",
            "seo_keywords": ["keyword1", "keyword2"],
            "content_flags": {
              "spam": boolean,
              "toxic": boolean,
              "low_quality": boolean,
              "inappropriate": boolean
            },
            "readability_score": number (1-10),
            "suggestions": ["improvement suggestion 1", "suggestion 2"]
          }`,
        },
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 1000,
    });

    const analysis = JSON.parse(response.choices[0].message.content || "{}");
    return analysis as ContentAnalysis;
  } catch (error) {
    console.error("AI content analysis failed:", error);
    // Return default analysis on error
    return {
      quality_score: 5,
      suggested_tags: [],
      suggested_category: category || "General",
      seo_keywords: [],
      content_flags: {
        spam: false,
        toxic: false,
        low_quality: false,
        inappropriate: false,
      },
      readability_score: 5,
      suggestions: ["AI analysis temporarily unavailable"],
    };
  }
}

export async function analyzeComment(content: string): Promise<CommentAnalysis> {
  try {
    // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
    const response = await getOpenAI().chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: `You are an AI comment moderator for an African news and blog platform. 
          Analyze comments for spam, toxicity, and inappropriate content. 
          Be culturally sensitive and consider African contexts and languages.`,
        },
        {
          role: "user",
          content: `Analyze this comment for moderation:
          "${content}"
          
          Return JSON with:
          {
            "is_spam": boolean,
            "is_toxic": boolean,
            "is_inappropriate": boolean,
            "confidence": number (0-1),
            "reason": "explanation if flagged"
          }`,
        },
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 300,
    });

    const analysis = JSON.parse(response.choices[0].message.content || "{}");
    return analysis as CommentAnalysis;
  } catch (error) {
    console.error("AI comment analysis failed:", error);
    return {
      is_spam: false,
      is_toxic: false,
      is_inappropriate: false,
      confidence: 0,
    };
  }
}

export async function generateBiographyFAQ(biography: string, profession: string): Promise<Array<{ question: string; answer: string }>> {
  try {
    // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
    const response = await getOpenAI().chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "Generate relevant FAQ questions and answers based on a person's biography. Focus on their career, achievements, and background.",
        },
        {
          role: "user",
          content: `Generate 5-8 FAQ items for this biography:
          Profession: ${profession}
          Biography: ${biography}
          
          Return JSON array:
          [
            {
              "question": "Question text",
              "answer": "Answer text"
            }
          ]`,
        },
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 1500,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return result.faq || [];
  } catch (error) {
    console.error("FAQ generation failed:", error);
    return [];
  }
}

export async function generateSEOSlug(title: string): Promise<string> {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
    .slice(0, 60);
}

export async function calculateReadingTime(content: string): Promise<number> {
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}
