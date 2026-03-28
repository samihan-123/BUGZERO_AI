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
exports.BugZeroCodeLensProvider = void 0;
const vscode = __importStar(require("vscode"));
class BugZeroCodeLensProvider {
    constructor() {
        this._onDidChangeCodeLenses = new vscode.EventEmitter();
        this.onDidChangeCodeLenses = this._onDidChangeCodeLenses.event;
        this.bugs = [];
    }
    refresh(bugs = []) {
        this.bugs = bugs;
        this._onDidChangeCodeLenses.fire();
    }
    provideCodeLenses(document) {
        const lenses = [];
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
exports.BugZeroCodeLensProvider = BugZeroCodeLensProvider;
//# sourceMappingURL=codeLensProvider.js.map