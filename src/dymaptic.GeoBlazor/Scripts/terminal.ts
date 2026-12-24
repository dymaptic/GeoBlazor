import { buildDotNetTerminalGenerated } from './terminal.gb';
import { buildJsTerminalGenerated } from './terminal.gb';

export function buildDotNetTerminal(jsObject: any): any {
    return buildDotNetTerminalGenerated(jsObject);
}

export function buildJsTerminal(dotNetObject: any): any {
    return buildJsTerminalGenerated(dotNetObject);
}
