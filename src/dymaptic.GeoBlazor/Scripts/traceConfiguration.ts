import { buildDotNetTraceConfigurationGenerated } from './traceConfiguration.gb';
import { buildJsTraceConfigurationGenerated } from './traceConfiguration.gb';

export function buildDotNetTraceConfiguration(jsObject: any): any {
    return buildDotNetTraceConfigurationGenerated(jsObject);
}

export function buildJsTraceConfiguration(dotNetObject: any): any {
    return buildJsTraceConfigurationGenerated(dotNetObject);
}
