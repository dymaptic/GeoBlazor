import { buildDotNetTerminalConfigurationPropertiesGenerated } from './terminalConfigurationProperties.gb';
import { buildJsTerminalConfigurationPropertiesGenerated } from './terminalConfigurationProperties.gb';

export function buildDotNetTerminalConfigurationProperties(jsObject: any): any {
    return buildDotNetTerminalConfigurationPropertiesGenerated(jsObject);
}

export function buildJsTerminalConfigurationProperties(dotNetObject: any): any {
    return buildJsTerminalConfigurationPropertiesGenerated(dotNetObject);
}
