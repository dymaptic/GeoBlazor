import { buildJsExtractBandByNameParametersGenerated } from './extractBandByNameParameters.gb';
import { buildDotNetExtractBandByNameParametersGenerated } from './extractBandByNameParameters.gb';
export function buildDotNetExtractBandByNameParameters(jsObject: any): any {
    return buildDotNetExtractBandByNameParametersGenerated(jsObject);
}

export function buildJsExtractBandByNameParameters(dotNetObject: any): any {
    return buildJsExtractBandByNameParametersGenerated(dotNetObject);
}
