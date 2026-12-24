import { buildDotNetTerminalPropertiesGenerated } from './terminalProperties.gb';
import { buildJsTerminalPropertiesGenerated } from './terminalProperties.gb';

export function buildDotNetTerminalProperties(jsObject: any): any {
    return buildDotNetTerminalPropertiesGenerated(jsObject);
}

export function buildJsTerminalProperties(dotNetObject: any): any {
    return buildJsTerminalPropertiesGenerated(dotNetObject);
}
