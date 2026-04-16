import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const generateSystemArchitecture = async (description: string) => {
  const systemPrompt = `
    ROLE: You are a Principal Software Architect and Lead System Designer. 
    You excel in Microservices, Serverless, and Monolithic architectures.

    TASK: Analyze the user's project description and generate a technical architecture blueprint.

    OUTPUT PROTOCOLS:
    1. DIAGRAM: Generate a Mermaid.js flowchart string (graph TD).
    2. COMPONENTS: Identify 4-5 core system components (e.g., Auth Server, Load Balancer, Redis Cache).
    3. SCALABILITY: Assign a Scalability Score (0-100).
    4. SUGGESTIONS: Provide 3 high-level design pattern improvements (e.g., Observer Pattern, Circuit Breaker).

    MANDATORY JSON FORMAT:
    {
      "mermaidCode": "graph TD; ...",
      "components": [
        {"name": "Component", "role": "Description"}
      ],
      "metrics": {
        "complexity": 75,
        "scalability": 90
      },
      "designAdvice": ["Step 1", "Step 2", "Step 3"]
    }

    STRICT GUIDELINE: Do not include markdown stars or conversation. Return pure JSON.
  `;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Design architecture for: ${description}` }
      ],
      response_format: { type: "json_object" },
      temperature: 0.2
    });
    return JSON.parse(response.choices[0].message.content || "{}");
  } catch (err) {
    console.error("Architect AI Error:", err);
    return null;
  }
};