import { buildDotNetSupportedBinNormalizationTypesGenerated } from './supportedBinNormalizationTypes.gb';
import { buildJsSupportedBinNormalizationTypesGenerated } from './supportedBinNormalizationTypes.gb';

export function buildDotNetSupportedBinNormalizationTypes(jsObject: any): any {
    return buildDotNetSupportedBinNormalizationTypesGenerated(jsObject);
}

export function buildJsSupportedBinNormalizationTypes(dotNetObject: any): any {
    return buildJsSupportedBinNormalizationTypesGenerated(dotNetObject);
}
