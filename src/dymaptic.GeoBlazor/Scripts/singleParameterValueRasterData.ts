import { buildDotNetSingleParameterValueRasterDataGenerated } from './singleParameterValueRasterData.gb';
import { buildJsSingleParameterValueRasterDataGenerated } from './singleParameterValueRasterData.gb';

export function buildDotNetSingleParameterValueRasterData(jsObject: any): any {
    return buildDotNetSingleParameterValueRasterDataGenerated(jsObject);
}

export function buildJsSingleParameterValueRasterData(dotNetObject: any): any {
    return buildJsSingleParameterValueRasterDataGenerated(dotNetObject);
}
