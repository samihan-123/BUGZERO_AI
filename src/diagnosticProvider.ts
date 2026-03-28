import * as vscode from 'vscode';
import { Bug } from './bugDetector';

export function updateDiagnostics(
    document: vscode.TextDocument,
    bugs: Bug[],
    collection: vscode.DiagnosticCollection
): void {
    collection.clear();

    if (bugs.length === 0) {
        return;
    }

    const diagnostics: vscode.Diagnostic[] = bugs.map(bug => {
        const lineIndex = Math.max(0, bug.line - 1);
        const line = document.lineAt(lineIndex);

        const range = new vscode.Range(
            lineIndex,
            0,
            lineIndex,
            line.text.length
        );

        const severity = bug.severity === 'critical'
            ? vscode.DiagnosticSeverity.Error
            : bug.severity === 'warning'
                ? vscode.DiagnosticSeverity.Warning
                : vscode.DiagnosticSeverity.Information;

        const diagnostic = new vscode.Diagnostic(
            range,
            `🐛 ${bug.title} — click "Explain Bug" above to learn more`,
            severity
        );

        diagnostic.source = 'BugZero AI';
        diagnostic.code = JSON.stringify(bug);

        return diagnostic;
    });

    collection.set(document.uri, diagnostics);
}