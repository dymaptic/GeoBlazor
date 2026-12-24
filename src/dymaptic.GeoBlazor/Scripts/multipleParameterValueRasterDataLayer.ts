// override generated code in this file
import MultipleParameterValueRasterDataLayerGenerated from './multipleParameterValueRasterDataLayer.gb';

export default class MultipleParameterValueRasterDataLayerWrapper
    extends MultipleParameterValueRasterDataLayerGenerated {

    constructor(layer: any) {
        super(layer);
    }

}

export async function buildDotNetMultipleParameterValueRasterDataLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMultipleParameterValueRasterDataLayerGenerated } =
        await import('./multipleParameterValueRasterDataLayer.gb');
    return await buildDotNetMultipleParameterValueRasterDataLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsMultipleParameterValueRasterDataLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMultipleParameterValueRasterDataLayerGenerated } =
        await import('./multipleParameterValueRasterDataLayer.gb');
    return await buildJsMultipleParameterValueRasterDataLayerGenerated(dotNetObject, layerId, viewId);
}
