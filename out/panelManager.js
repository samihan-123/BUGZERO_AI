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
exports.BugZeroPanelManager = void 0;
const vscode = __importStar(require("vscode"));
class BugZeroPanelManager {
    static show(extensionUri, bug) {
        if (BugZeroPanelManager.currentPanel) {
            BugZeroPanelManager.currentPanel.reveal(vscode.ViewColumn.Two);
        }
        else {
            BugZeroPanelManager.currentPanel = vscode.window.createWebviewPanel('bugzero', 'BugZero AI — Mentor', vscode.ViewColumn.Two, { enableScripts: true });
            BugZeroPanelManager.currentPanel.onDidDispose(() => {
                BugZeroPanelManager.currentPanel = undefined;
            });
        }
        BugZeroPanelManager.currentPanel.webview.html =
            BugZeroPanelManager.getHtml(bug);
    }
    static getHtml(bug) {
        const severityColor = bug.severity === 'critical' ? '#E24B4A'
            : bug.severity === 'warning' ? '#EF9F27' : '#378ADD';
        const severityIcon = bug.severity === 'critical' ? '🔴'
            : bug.severity === 'warning' ? '🟡' : '🔵';
        const severityBg = bug.severity === 'critical' ? 'rgba(226,75,74,0.1)'
            : bug.severity === 'warning' ? 'rgba(239,159,39,0.1)' : 'rgba(55,138,221,0.1)';
        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>BugZero AI</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-dark.min.css">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            background: #0d1117;
            color: #e6edf3;
            padding: 0;
            line-height: 1.6;
            min-height: 100vh;
        }

        /* Top gradient header */
        .hero {
            background: linear-gradient(135deg, #1a1f2e 0%, #16213e 50%, #0f3460 100%);
            padding: 24px 20px;
            border-bottom: 1px solid #21262d;
            position: relative;
            overflow: hidden;
        }

        .hero::before {
            content: '';
            position: absolute;
            top: -50%;
            right: -20%;
            width: 300px;
            height: 300px;
            background: radial-gradient(circle, ${severityColor}15 0%, transparent 70%);
            border-radius: 50%;
        }

        .hero-top {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 16px;
        }

        .logo-circle {
            width: 42px;
            height: 42px;
            background: linear-gradient(135deg, ${severityColor}, ${severityColor}88);
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            box-shadow: 0 4px 15px ${severityColor}40;
        }

        .brand h1 {
            font-size: 16px;
            font-weight: 700;
            color: #fff;
            letter-spacing: 0.5px;
        }

        .brand p {
            font-size: 11px;
            color: #8b949e;
        }

        .severity-pill {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 5px 14px;
            border-radius: 20px;
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 1px;
            text-transform: uppercase;
            background: ${severityBg};
            color: ${severityColor};
            border: 1px solid ${severityColor}44;
            margin-bottom: 10px;
        }

        .bug-title {
            font-size: 22px;
            font-weight: 700;
            color: #fff;
            margin-bottom: 6px;
            line-height: 1.3;
        }

        .line-badge {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            background: #21262d;
            border: 1px solid #30363d;
            border-radius: 6px;
            padding: 3px 10px;
            font-size: 12px;
            color: #8b949e;
        }

        /* Content area */
        .content {
            padding: 20px;
            display: flex;
            flex-direction: column;
            gap: 14px;
        }

        .card {
            background: #161b22;
            border: 1px solid #21262d;
            border-radius: 12px;
            overflow: hidden;
            transition: border-color 0.2s;
        }

        .card:hover { border-color: #30363d; }

        .card-header {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 12px 16px;
            background: #0d1117;
            border-bottom: 1px solid #21262d;
        }

        .card-icon {
            width: 28px;
            height: 28px;
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
        }

        .card-title {
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1px;
            color: #8b949e;
        }

        .card-body {
            padding: 16px;
            font-size: 14px;
            color: #c9d1d9;
            line-height: 1.8;
        }

        /* Mentor card special style */
        .mentor-card { border-left: 3px solid ${severityColor}; }

        .mentor-card .card-header { 
            background: ${severityBg};
            border-bottom-color: ${severityColor}22;
        }

        .mentor-card .card-icon { background: ${severityColor}22; }
        .mentor-card .card-title { color: ${severityColor}; }

        /* Fix card special style */
        .fix-card { border-left: 3px solid #3fb950; }

        .fix-card .card-header {
            background: rgba(63,185,80,0.05);
            border-bottom-color: rgba(63,185,80,0.2);
        }

        .fix-card .card-icon { background: rgba(63,185,80,0.15); }
        .fix-card .card-title { color: #3fb950; }

        /* Code block */
        .code-wrapper {
            margin: 0;
            border-radius: 0;
        }

        .code-wrapper pre {
            margin: 0 !important;
            border-radius: 0 !important;
            background: #0d1117 !important;
            padding: 16px !important;
        }

        .code-wrapper code {
            font-size: 13px !important;
            font-family: 'Cascadia Code', 'Fira Code', monospace !important;
        }

        .fix-explanation {
            padding: 12px 16px;
            font-size: 13px;
            color: #8b949e;
            border-top: 1px solid #21262d;
            background: #0d1117;
            line-height: 1.6;
        }

        /* Quick tips */
        .tips-card .card-icon { background: rgba(210,153,34,0.15); }
        .tips-card .card-title { color: #d2993a; }

        .tip-item {
            display: flex;
            align-items: flex-start;
            gap: 10px;
            padding: 6px 0;
            font-size: 13px;
            color: #8b949e;
            border-bottom: 1px solid #21262d11;
        }

        .tip-item:last-child { border-bottom: none; }
        .tip-dot {
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: #d2993a;
            margin-top: 6px;
            flex-shrink: 0;
        }

        /* Footer */
        .footer {
            text-align: center;
            padding: 16px;
            font-size: 11px;
            color: #484f58;
            border-top: 1px solid #21262d;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
        }

        .powered-badge {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            background: #21262d;
            border: 1px solid #30363d;
            border-radius: 20px;
            padding: 3px 10px;
            font-size: 11px;
            color: #8b949e;
        }
    </style>
</head>
<body>
    <!-- Hero Header -->
    <div class="hero">
        <div class="hero-top">
            <div class="logo-circle">🐛</div>
            <div class="brand">
                <h1>BugZero AI</h1>
                <p>Senior Dev Mentor Mode</p>
            </div>
        </div>
        <div class="severity-pill">${severityIcon} ${bug.severity}</div>
        <div class="bug-title">${bug.title}</div>
        <div class="line-badge">📍 Line ${bug.line}</div>
    </div>

    <!-- Content -->
    <div class="content">

        <!-- Mentor Explanation -->
        <div class="card mentor-card">
            <div class="card-header">
                <div class="card-icon">🧑‍🏫</div>
                <span class="card-title">Mentor Explanation</span>
            </div>
            <div class="card-body">${bug.explanation}</div>
        </div>

        <!-- Fix Suggestion -->
        <div class="card fix-card">
            <div class="card-header">
                <div class="card-icon">💡</div>
                <span class="card-title">Suggested Fix</span>
            </div>
            <div class="code-wrapper">
                <pre><code class="javascript">${bug.fix}</code></pre>
            </div>
            <div class="fix-explanation">💬 ${bug.fixExplanation}</div>
        </div>

        <!-- Quick Tips -->
        <div class="card tips-card">
            <div class="card-header">
                <div class="card-icon">⚡</div>
                <span class="card-title">Pro Tips</span>
            </div>
            <div class="card-body">
                <div class="tip-item">
                    <div class="tip-dot"></div>
                    <span>Always validate inputs before using them in functions</span>
                </div>
                <div class="tip-item">
                    <div class="tip-dot"></div>
                    <span>Use optional chaining (?.) to safely access nested properties</span>
                </div>
                <div class="tip-item">
                    <div class="tip-dot"></div>
                    <span>Write unit tests to catch these bugs automatically next time</span>
                </div>
            </div>
        </div>

    </div>

    <!-- Footer -->
    <div class="footer">
        <span class="powered-badge">⚡ Powered by BugZero AI × Google Gemini 2.5</span>
    </div>

    <script>hljs.highlightAll();</script>
</body>
</html>`;
    }
}
exports.BugZeroPanelManager = BugZeroPanelManager;
//# sourceMappingURL=panelManager.js.map