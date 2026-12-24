import { buildJsImagePixelLocationParametersGenerated } from './imagePixelLocationParameters.gb';
import { buildDotNetImagePixelLocationParametersGenerated } from './imagePixelLocationParameters.gb';

export function buildDotNetImagePixelLocationParameters(jsObject: any): any {
    return buildDotNetImagePixelLocationParametersGenerated(jsObject);
}

export function buildJsImagePixelLocationParameters(dotNetObject: any): any {
    return buildJsImagePixelLocationParametersGenerated(dotNetObject);
}
