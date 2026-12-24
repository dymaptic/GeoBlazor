import { buildDotNetUNTraceConfigurationPropertiesGenerated } from './uNTraceConfigurationProperties.gb';
import { buildJsUNTraceConfigurationPropertiesGenerated } from './uNTraceConfigurationProperties.gb';

export function buildDotNetUNTraceConfigurationProperties(jsObject: any): any {
    return buildDotNetUNTraceConfigurationPropertiesGenerated(jsObject);
}

export function buildJsUNTraceConfigurationProperties(dotNetObject: any): any {
    return buildJsUNTraceConfigurationPropertiesGenerated(dotNetObject);
}
