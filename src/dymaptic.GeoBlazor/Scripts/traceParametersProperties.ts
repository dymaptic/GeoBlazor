import { buildDotNetTraceParametersPropertiesGenerated } from './traceParametersProperties.gb';
import { buildJsTraceParametersPropertiesGenerated } from './traceParametersProperties.gb';

export function buildDotNetTraceParametersProperties(jsObject: any): any {
    return buildDotNetTraceParametersPropertiesGenerated(jsObject);
}

export function buildJsTraceParametersProperties(dotNetObject: any): any {
    return buildJsTraceParametersPropertiesGenerated(dotNetObject);
}
