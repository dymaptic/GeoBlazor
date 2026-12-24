import { buildDotNetImageToMapParametersGenerated } from './imageToMapParameters.gb';
import { buildJsImageToMapParametersGenerated } from './imageToMapParameters.gb';

export function buildDotNetImageToMapParameters(jsObject: any): any {
    return buildDotNetImageToMapParametersGenerated(jsObject);
}

export function buildJsImageToMapParameters(dotNetObject: any): any {
    return buildJsImageToMapParametersGenerated(dotNetObject);
}
