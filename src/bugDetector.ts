import * as vscode from 'vscode';
import { GoogleGenerativeAI } from "@google/generative-ai";

export interface Bug {
    line: number;
    column: number;
    severity: 'critical' | 'warning' | 'suggestion';
    title: string;
    explanation: string;
    fix: string;
    fixExplanation: string;
}

export async function detectBugs(code: string, language: string): Promise<Bug[]> {
    const config = vscode.workspace.getConfiguration('bugzero');
    const apiKey = config.get<string>('geminiApiKey') || '';

    if (!apiKey) {
        vscode.window.showErrorMessage('BugZero AI: Please add your Gemini API key in Settings.');
        return [];
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ 
         model: "gemini-2.5-flash",
        generationConfig: { temperature: 0.1 } 
    });

    const prompt = `
You are a senior software engineer and mentor reviewing code.
Analyze this ${language} code and find bugs.

Return ONLY a valid JSON array (no markdown, no backticks, no extra text):
[
  {
    "line": 5,
    "column": 0,
    "severity": "critical",
    "title": "Short bug title",
    "explanation": "Explain like a mentor why this is a bug, what goes wrong and when it happens",
    "fix": "the fixed code snippet only",
    "fixExplanation": "Why does this fix work?"
  }
]

If no bugs found return empty array: []

Code to analyze:
${code}`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        console.log('Gemini raw response:', text);

        const cleaned = text.replace(/```json|```/g, '').trim();
        const bugs = JSON.parse(cleaned) as Bug[];

        console.log('Parsed bugs:', bugs);
        return bugs;

    } catch (error) {
        const errMsg = error instanceof Error ? error.message : String(error);
        console.error('BugZero AI full error:', error);
        vscode.window.showErrorMessage(`BugZero AI Error: ${errMsg}`);
        return [];
    }
}