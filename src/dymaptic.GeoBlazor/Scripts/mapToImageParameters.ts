import { buildDotNetMapToImageParametersGenerated } from './mapToImageParameters.gb';
import { buildJsMapToImageParametersGenerated } from './mapToImageParameters.gb';

export function buildDotNetMapToImageParameters(jsObject: any): any {
    return buildDotNetMapToImageParametersGenerated(jsObject);
}

export function buildJsMapToImageParameters(dotNetObject: any): any {
    return buildJsMapToImageParametersGenerated(dotNetObject);
}
