import { buildDotNetTerminalConfigurationGenerated } from './terminalConfiguration.gb';
import { buildJsTerminalConfigurationGenerated } from './terminalConfiguration.gb';

export function buildDotNetTerminalConfiguration(jsObject: any): any {
    return buildDotNetTerminalConfigurationGenerated(jsObject);
}

export function buildJsTerminalConfiguration(dotNetObject: any): any {
    return buildJsTerminalConfigurationGenerated(dotNetObject);
}
