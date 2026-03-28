"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.detectBugs = detectBugs;
const vscode = __importStar(require("vscode"));
const generative_ai_1 = require("@google/generative-ai");
async function detectBugs(code, language) {
    const config = vscode.workspace.getConfiguration('bugzero');
    const apiKey = config.get('geminiApiKey') || '';
    if (!apiKey) {
        vscode.window.showErrorMessage('BugZero AI: Please add your Gemini API key in Settings.');
        return [];
    }
    const genAI = new generative_ai_1.GoogleGenerativeAI(apiKey);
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
        const bugs = JSON.parse(cleaned);
        console.log('Parsed bugs:', bugs);
        return bugs;
    }
    catch (error) {
        const errMsg = error instanceof Error ? error.message : String(error);
        console.error('BugZero AI full error:', error);
        vscode.window.showErrorMessage(`BugZero AI Error: ${errMsg}`);
        return [];
    }
}
//# sourceMappingURL=bugDetector.js.map