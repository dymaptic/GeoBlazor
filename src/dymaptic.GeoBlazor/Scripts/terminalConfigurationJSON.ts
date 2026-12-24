import { buildDotNetTerminalConfigurationJSONGenerated } from './terminalConfigurationJSON.gb';
import { buildJsTerminalConfigurationJSONGenerated } from './terminalConfigurationJSON.gb';

export function buildDotNetTerminalConfigurationJSON(jsObject: any): any {
    return buildDotNetTerminalConfigurationJSONGenerated(jsObject);
}

export function buildJsTerminalConfigurationJSON(dotNetObject: any): any {
    return buildJsTerminalConfigurationJSONGenerated(dotNetObject);
}
