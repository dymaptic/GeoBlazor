import { buildJsDensifyParametersGenerated } from './densifyParameters.gb';
import { buildDotNetDensifyParametersGenerated } from './densifyParameters.gb';

export function buildDotNetDensifyParameters(jsObject: any): any {
    return buildDotNetDensifyParametersGenerated(jsObject);
}

export function buildJsDensifyParameters(dotNetObject: any): any {
    return buildJsDensifyParametersGenerated(dotNetObject);
}
