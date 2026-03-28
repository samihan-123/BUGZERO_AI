# 🐛 BugZero AI

> Your AI-powered senior dev mentor right inside VS Code!

## 🏆 Hackathon Project

BugZero AI is a VS Code extension that acts as your personal senior developer mentor — finding bugs in your code and explaining them in plain English, just like a real mentor would.

## 💡 The Problem We Solve

Most tools just tell you WHAT the bug is.
BugZero AI tells you WHY it's a bug, WHEN it happens, and HOW to fix it — like a senior dev sitting next to you!

| Other Tools | BugZero AI |
|---|---|
| ❌ "TypeError: Cannot read property" | ✅ "Hey! user can be null here when the API fails..." |
| ❌ Just highlights the error | ✅ Explains WHY + gives a fix + teaches you |
| ❌ You have to leave your editor | ✅ Everything stays inside VS Code |

## ✨ Features

- 🔍 **Smart Bug Detection** — Scans your code using Google Gemini 2.5 AI
- 🧑‍🏫 **Mentor Explanations** — Plain English explanations like a senior dev
- 💡 **Fix Suggestions** — One click to see the exact fix
- 🔴 **Inline Underlines** — Red/yellow highlights on buggy lines
- ⚡ **CodeLens Buttons** — "Explain Bug" buttons above every bug
- 📊 **Bug Count Status Bar** — Live bug count at the bottom of VS Code

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Extension | TypeScript + VS Code API |
| AI Brain | Google Gemini 2.5 Flash |
| UI Panel | HTML + CSS + Highlight.js |
| Runtime | Node.js |

## 🚀 How to Use

1. Install the extension
2. Add your free Gemini API key in Settings → BugZero AI
3. Open any code file
4. Click `🐛 BugZero AI` in the status bar
5. Watch the magic happen!

## 🔑 Getting Your Free API Key

1. Go to [aistudio.google.com](https://aistudio.google.com)
2. Click "Get API Key"
3. Copy and paste in VS Code Settings → search "bugzero"

## 👨‍💻 Built With ❤️ for Hackathon 2026