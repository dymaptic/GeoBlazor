import { buildJsProjectParametersGenerated } from './projectParameters.gb';
import { buildDotNetProjectParametersGenerated } from './projectParameters.gb';

export function buildDotNetProjectParameters(jsObject: any): any {
    return buildDotNetProjectParametersGenerated(jsObject);
}

export function buildJsProjectParameters(dotNetObject: any): any {
    return buildJsProjectParametersGenerated(dotNetObject);
}
