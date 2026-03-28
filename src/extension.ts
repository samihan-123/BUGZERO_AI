import * as vscode from 'vscode';
import { detectBugs } from './bugDetector';
import type { Bug } from './bugDetector';
import { updateDiagnostics } from './diagnosticProvider';
import { BugZeroCodeLensProvider } from './codeLensProvider';
import { BugZeroPanelManager } from './panelManager';

let diagnosticCollection: vscode.DiagnosticCollection;
let codeLensProvider: BugZeroCodeLensProvider;
let statusBar: vscode.StatusBarItem;

export function activate(context: vscode.ExtensionContext) {
    console.log('BugZero AI is now active!');

    diagnosticCollection = vscode.languages.createDiagnosticCollection('bugzero');
    context.subscriptions.push(diagnosticCollection);

    codeLensProvider = new BugZeroCodeLensProvider();
    context.subscriptions.push(
        vscode.languages.registerCodeLensProvider(
            { scheme: 'file', language: '*' },
            codeLensProvider
        )
    );

    // Status bar with bug count
    statusBar = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    statusBar.text = '$(bug) BugZero AI';
    statusBar.command = 'bugzero.scanFile';
    statusBar.tooltip = 'Click to scan file for bugs';
    statusBar.backgroundColor = undefined;
    statusBar.show();
    context.subscriptions.push(statusBar);

    const scanCommand = vscode.commands.registerCommand('bugzero.scanFile', async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showWarningMessage('BugZero AI: Open a file first!');
            return;
        }

        const code = editor.document.getText();
        const language = editor.document.languageId;

        // Show scanning state in status bar
        statusBar.text = '$(sync~spin) Scanning...';
        statusBar.tooltip = 'BugZero AI is scanning your code...';

        await vscode.window.withProgress({
            location: vscode.ProgressLocation.Notification,
            title: '🔍 BugZero AI is scanning your code...',
            cancellable: false
        }, async () => {
            const bugs: Bug[] = await detectBugs(code, language);

            updateDiagnostics(editor.document, bugs, diagnosticCollection);
            codeLensProvider.refresh(bugs);

            if (bugs.length === 0) {
                // Green status — no bugs
                statusBar.text = '$(check) BugZero: Clean!';
                statusBar.tooltip = 'No bugs found — great code!';
                statusBar.backgroundColor = undefined;
                vscode.window.showInformationMessage('✅ BugZero AI: No bugs found! Great code!');
            } else {
                const criticalCount = bugs.filter(b => b.severity === 'critical').length;
                const warningCount = bugs.filter(b => b.severity === 'warning').length;

                // Red status — bugs found
                statusBar.text = `$(bug) ${bugs.length} Bug${bugs.length > 1 ? 's' : ''} Found`;
                statusBar.tooltip = `🔴 ${criticalCount} critical  🟡 ${warningCount} warnings — Click to rescan`;
                statusBar.backgroundColor = new vscode.ThemeColor('statusBarItem.errorBackground');

                vscode.window.showWarningMessage(
                    `🐛 BugZero AI found ${bugs.length} bug(s)! Click "Explain Bug" to learn more.`
                );
            }
        });
    });

    const explainCommand = vscode.commands.registerCommand('bugzero.explainBug', (bug: Bug) => {
        BugZeroPanelManager.show(context.extensionUri, bug);
    });

    context.subscriptions.push(scanCommand, explainCommand);
}

export function deactivate() {
    diagnosticCollection.dispose();
}