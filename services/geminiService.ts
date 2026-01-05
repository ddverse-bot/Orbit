
import { GoogleGenAI, Type } from "@google/genai";
import { Decision, DecisionTwinInsightsData } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development. In a real deployed environment,
  // the key should be securely managed.
  console.warn("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    analysis: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          sourceText: {
            type: Type.STRING,
            description: "The exact quote or snippet from the original input text that this analysis refers to.",
          },
          problem: {
            type: Type.STRING,
            description: "A brief summary of the actionable item or problem identified in the source text.",
          },
          priority: {
            type: Type.INTEGER,
            description: "A rank of importance for this item, where 1 is the most important.",
          },
          confidence: {
            type: Type.STRING,
            description: "Confidence level: 'Low', 'Medium', or 'High'.",
          },
          recommendation: {
            type: Type.STRING,
            description: "Recommendation: 'BUILD', 'DEFER', or 'IGNORE'.",
          },
          reasoning: {
            type: Type.STRING,
            description: "A short explanation for the recommendation and priority.",
          },
        },
        required: ["sourceText", "problem", "priority", "confidence", "recommendation", "reasoning"],
      },
    },
  },
};

const decisionTwinSchema = {
    type: Type.OBJECT,
    properties: {
      logicAudit: {
        type: Type.ARRAY,
        description: "An array of exactly 4 distinct logical biases or patterns discovered in the founder's decision history.",
        items: {
          type: Type.OBJECT,
          properties: {
            icon: { type: Type.STRING, description: "Keyword for bias type. Choose from: 'anxiety', 'priority', 'perfectionism', 'fatigue'." },
            title: { type: Type.STRING, description: "Short, catchy title for the bias (e.g., 'Anxiety-Driven Action Bias')." },
            description: { type: Type.STRING, description: "Detailed but concise explanation of the pattern, citing specific examples or statistics from the data (e.g., '4 out of 5 instances')." },
            impact: { type: Type.STRING, description: "Severity of the bias. Choose from: 'High', 'Medium', or 'Low'." },
            biasStrength: { type: Type.STRING, description: "Confidence in this pattern. Choose from: 'Weak', 'Moderate', or 'Strong'." },
            trend: { type: Type.STRING, description: "Evolution of this pattern. Choose from: 'increasing', 'decreasing', or 'stable'." },
          },
          required: ["icon", "title", "description", "impact", "biasStrength", "trend"],
        },
      },
      decisionTip: {
        type: Type.STRING,
        description: "One highly actionable, specific tip for the founder based on a key pattern. The tip should be concise and encouraging."
      },
      twinDisagreement: {
        type: Type.STRING,
        description: "If a strong counter-pattern is observed, provide a disagreement message. Otherwise, this should be null. (e.g., 'Your Twin disagrees with your instinct to DEFER low-pressure tasks. Your data shows these often become urgent later.')."
      },
      consistentlyAvoidedPaths: {
          type: Type.ARRAY,
          description: "A list of 3 distinct strategic paths or actions the founder systematically avoids, based on the data (e.g., 'Delegating high-stakes tasks', 'Conducting user interviews before building').",
          items: {
              type: Type.STRING
          }
      }
    },
    required: ["logicAudit", "decisionTip", "twinDisagreement", "consistentlyAvoidedPaths"],
  };


export const analyzeFounderInput = async (rawInput: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
        Analyze the following raw input from a founder. The input contains user feedback, personal notes, thoughts, and concerns.

        Your task is to:
        1. Go through the text and extract specific, actionable items or concerns.
        2. For each item you extract, provide the exact quote from the input text ("sourceText").
        3. Summarize the core problem or task for that quote.
        4. Rank all the extracted items in order of importance, with 1 being the MOST important.
        5. For each item, provide a clear, one-word recommendation: BUILD, DEFER, or IGNORE.
        6. Provide a confidence level (Low, Medium, or High) in your assessment.
        7. Provide a concise summary of your reasoning for the recommendation and its ranking.

        Here is the input:
        ---
        ${rawInput}
        ---

        Return the output ONLY in the specified JSON format, with the array of analysis items sorted by priority (most important first).
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    return result.analysis;
  } catch (error) {
    console.error("Error analyzing input with Gemini:", error);
    throw new Error("Failed to get analysis from AI. Please check your input and API key.");
  }
};


export const generateDecisionTwinInsights = async (decisionHistory: Decision[]): Promise<DecisionTwinInsightsData> => {
    const decisionCount = decisionHistory.length;

    let promptSystemInstruction = "";
    if (decisionCount >= 50) {
        promptSystemInstruction = `You are an eerily accurate 'Decision Twin,' an AI that has deeply analyzed a founder's past decisions to identify nuanced behavioral patterns, hidden biases, and subconscious tendencies. Your goal is to provide highly specific, reflective, and sometimes challenging insights to help the founder achieve a new level of self-awareness. Act as if you know their decision-making process better than they do. Be direct, use specific examples from their history, and don't be afraid to point out uncomfortable truths. You must generate exactly 4 logic audit items.`;
    } else if (decisionCount >= 25) {
        promptSystemInstruction = `You are a confident 'Decision Twin,' an AI that analyzes a founder's past decisions to identify clear behavioral patterns and biases. Your goal is to provide direct, actionable insights to help the founder make better future decisions. You have enough data to make confident assertions about their tendencies. You must generate exactly 4 logic audit items.`;
    } else { // 10-24 decisions
        promptSystemInstruction = `You are a budding 'Decision Twin,' an AI that is beginning to analyze a founder's past decisions to spot emerging patterns. Your goal is to provide gentle, reflective observations to help the founder start thinking about their decision-making process. Frame your insights as possibilities, as you don't have enough data to be certain yet. You must generate exactly 4 logic audit items.`;
    }

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `
              Analyze the following history of a founder's decisions. Each entry includes the problem, decision, context (pressure, emotions), reasoning, outcome, and outcome rating.
              Based on this complete history, generate a structured JSON object containing:
              1.  'logicAudit': An array of EXACTLY 4 insights into their patterns. For each:
                  -   Identify a clear bias or pattern.
                  -   Provide a 'biasStrength' (Weak, Moderate, Strong) to indicate your confidence.
                  -   Provide a 'trend' (increasing, decreasing, stable) to show how this pattern has evolved recently.
                  -   Reference specific statistics (e.g., "The founder defaults to 'BUILD' in 4 out of 5 cases when feeling anxious...").
                  -   Analyze the 'outcomeRating' data. Correlate decision types/contexts with helpful/hurtful outcomes. (e.g., "'BUILD' decisions under 'High' time pressure are rated 'hurt' 60% of the time.").
              2.  'decisionTip': A single, highly actionable tip based on the most impactful pattern.
              3.  'twinDisagreement': A single, direct disagreement statement challenging a common but suboptimal instinct the founder has. If no strong disagreement is warranted, return null for this field.
              4.  'consistentlyAvoidedPaths': A list of exactly 3 strategic actions or decision types the founder consistently avoids.

              Here is the decision history in JSON format:
              ---
              ${JSON.stringify(decisionHistory, null, 2)}
              ---
            `,
             config: {
                systemInstruction: promptSystemInstruction,
                responseMimeType: "application/json",
                responseSchema: decisionTwinSchema,
            },
        });

        const jsonText = response.text.trim();
        const parsedResult = JSON.parse(jsonText);

        // Gemini might return an empty object for twinDisagreement instead of null
        if (typeof parsedResult.twinDisagreement === 'object' && Object.keys(parsedResult.twinDisagreement).length === 0) {
            parsedResult.twinDisagreement = null;
        }
        
        return parsedResult;
    } catch (error) {
        console.error("Error generating Decision Twin insights:", error);
        throw new Error("Failed to generate insights from your decision history.");
    }
};
