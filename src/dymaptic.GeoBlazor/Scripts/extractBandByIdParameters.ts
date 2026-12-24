import { buildJsExtractBandByIdParametersGenerated } from './extractBandByIdParameters.gb';
import { buildDotNetExtractBandByIdParametersGenerated } from './extractBandByIdParameters.gb';
export function buildDotNetExtractBandByIdParameters(jsObject: any): any {
    return buildDotNetExtractBandByIdParametersGenerated(jsObject);
}

export function buildJsExtractBandByIdParameters(dotNetObject: any): any {
    return buildJsExtractBandByIdParametersGenerated(dotNetObject);
}
