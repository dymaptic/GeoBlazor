import { buildDotNetImageToMapMultirayParametersGenerated } from './imageToMapMultirayParameters.gb';
import { buildJsImageToMapMultirayParametersGenerated } from './imageToMapMultirayParameters.gb';

export function buildDotNetImageToMapMultirayParameters(jsObject: any): any {
    return buildDotNetImageToMapMultirayParametersGenerated(jsObject);
}

export function buildJsImageToMapMultirayParameters(dotNetObject: any): any {
    return buildJsImageToMapMultirayParametersGenerated(dotNetObject);
}
