import { GoogleGenAI } from "@google/genai";
import { Finding } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeFindings(findings: Finding[], target: string): Promise<string> {
  if (findings.length === 0) return "No findings to analyze.";

  const prompt = `
    You are a senior cybersecurity analyst. Analyze the following reconnaissance findings for the target: ${target}.
    
    Findings:
    ${findings.map(f => `- [${f.severity.toUpperCase()}] ${f.title} (${f.tool}): ${f.description}`).join('\n')}
    
    Provide a concise executive summary of the security posture, highlight the most critical risks, and suggest immediate remediation steps.
    Keep the tone professional and technical. Use Markdown for formatting.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text || "Failed to generate analysis.";
  } catch (error) {
    console.error("Gemini analysis error:", error);
    return "Error analyzing findings with AI.";
  }
}

export async function simulateScanLogs(target: string, tools: string[]): Promise<string[]> {
  const logs = [
    `[*] Initializing Vanguard Recon Pipeline for target: ${target}`,
    `[*] Working directory: /outputs/${target}_${new Date().toISOString().replace(/[:.]/g, '')}`,
    `[*] Tool check: ${tools.join(', ')} confirmed.`,
    `[*] Starting Masscan on all ports...`,
  ];
  
  return logs;
}
