import { buildJsMultipleParameterValueRasterDataGenerated } from './multipleParameterValueRasterData.gb';
import { buildDotNetMultipleParameterValueRasterDataGenerated } from './multipleParameterValueRasterData.gb';

export function buildDotNetMultipleParameterValueRasterData(jsObject: any): any {
    return buildDotNetMultipleParameterValueRasterDataGenerated(jsObject);
}

export function buildJsMultipleParameterValueRasterData(dotNetObject: any): any {
    return buildJsMultipleParameterValueRasterDataGenerated(dotNetObject);
}
