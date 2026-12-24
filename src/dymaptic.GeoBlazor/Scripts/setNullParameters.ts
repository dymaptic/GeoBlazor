import { buildJsSetNullParametersGenerated } from './setNullParameters.gb';
import { buildDotNetSetNullParametersGenerated } from './setNullParameters.gb';
export function buildDotNetSetNullParameters(jsObject: any): any {
    return buildDotNetSetNullParametersGenerated(jsObject);
}

export function buildJsSetNullParameters(dotNetObject: any): any {
    return buildJsSetNullParametersGenerated(dotNetObject);
}
