import { buildJsTraceParametersGenerated } from './traceParameters.gb';
import { buildDotNetTraceParametersGenerated } from './traceParameters.gb';
export function buildDotNetTraceParameters(jsObject: any): any {
    return buildDotNetTraceParametersGenerated(jsObject);
}

export function buildJsTraceParameters(dotNetObject: any): any {
    return buildJsTraceParametersGenerated(dotNetObject);
}
