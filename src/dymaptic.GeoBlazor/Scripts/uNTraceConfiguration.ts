import { buildDotNetUNTraceConfigurationGenerated } from './uNTraceConfiguration.gb';
import { buildJsUNTraceConfigurationGenerated } from './uNTraceConfiguration.gb';

export function buildDotNetUNTraceConfiguration(jsObject: any): any {
    return buildDotNetUNTraceConfigurationGenerated(jsObject);
}

export function buildJsUNTraceConfiguration(dotNetObject: any): any {
    return buildJsUNTraceConfigurationGenerated(dotNetObject);
}
