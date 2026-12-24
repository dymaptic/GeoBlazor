import { buildDotNetTraceConfigurationParametersGenerated } from './traceConfigurationParameters.gb';
import { buildJsTraceConfigurationParametersGenerated } from './traceConfigurationParameters.gb';
export function buildDotNetTraceConfigurationParameters(jsObject: any): any {
    return buildDotNetTraceConfigurationParametersGenerated(jsObject);
}

export function buildJsTraceConfigurationParameters(dotNetObject: any): any {
    return buildJsTraceConfigurationParametersGenerated(dotNetObject);
}
