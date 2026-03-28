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
exports.updateDiagnostics = updateDiagnostics;
const vscode = __importStar(require("vscode"));
function updateDiagnostics(document, bugs, collection) {
    collection.clear();
    if (bugs.length === 0) {
        return;
    }
    const diagnostics = bugs.map(bug => {
        const lineIndex = Math.max(0, bug.line - 1);
        const line = document.lineAt(lineIndex);
        const range = new vscode.Range(lineIndex, 0, lineIndex, line.text.length);
        const severity = bug.severity === 'critical'
            ? vscode.DiagnosticSeverity.Error
            : bug.severity === 'warning'
                ? vscode.DiagnosticSeverity.Warning
                : vscode.DiagnosticSeverity.Information;
        const diagnostic = new vscode.Diagnostic(range, `🐛 ${bug.title} — click "Explain Bug" above to learn more`, severity);
        diagnostic.source = 'BugZero AI';
        diagnostic.code = JSON.stringify(bug);
        return diagnostic;
    });
    collection.set(document.uri, diagnostics);
}
//# sourceMappingURL=diagnosticProvider.js.map