import { buildDotNetImageParametersGenerated } from './imageParameters.gb';
import { buildJsImageParametersGenerated } from './imageParameters.gb';

export function buildDotNetImageParameters(jsObject: any): any {
    return buildDotNetImageParametersGenerated(jsObject);
}

export function buildJsImageParameters(dotNetObject: any): any {
    return buildJsImageParametersGenerated(dotNetObject);
}
