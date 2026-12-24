import { buildDotNetMultipleParameterValueRasterDataValueGenerated } from './multipleParameterValueRasterDataValue.gb';
import { buildJsMultipleParameterValueRasterDataValueGenerated } from './multipleParameterValueRasterDataValue.gb';

export function buildDotNetMultipleParameterValueRasterDataValue(jsObject: any): any {
    return buildDotNetMultipleParameterValueRasterDataValueGenerated(jsObject);
}

export function buildJsMultipleParameterValueRasterDataValue(dotNetObject: any): any {
    return buildJsMultipleParameterValueRasterDataValueGenerated(dotNetObject);
}
