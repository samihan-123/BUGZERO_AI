import * as vscode from 'vscode';
import { Bug } from './bugDetector';

export class BugZeroCodeLensProvider implements vscode.CodeLensProvider {
    private _onDidChangeCodeLenses = new vscode.EventEmitter<void>();
    public readonly onDidChangeCodeLenses = this._onDidChangeCodeLenses.event;

    private bugs: Bug[] = [];

    refresh(bugs: Bug[] = []) {
        this.bugs = bugs;
        this._onDidChangeCodeLenses.fire();
    }

    provideCodeLenses(document: vscode.TextDocument): vscode.CodeLens[] {
        const lenses: vscode.CodeLens[] = [];

        this.bugs.forEach(bug => {
            const lineIndex = Math.max(0, bug.line - 1);
            const range = new vscode.Range(lineIndex, 0, lineIndex, 0);

            const severityIcon = bug.severity === 'critical' ? '🔴' 
                : bug.severity === 'warning' ? '🟡' : '🔵';

            lenses.push(new vscode.CodeLens(range, {
                title: `${severityIcon} Explain Bug — ${bug.title}`,
                command: 'bugzero.explainBug',
                arguments: [bug]
            }));
        });

        return lenses;
    }
}