// override generated code in this file
import SingleParameterValueRasterDataLayerGenerated from './singleParameterValueRasterDataLayer.gb';

export default class SingleParameterValueRasterDataLayerWrapper extends SingleParameterValueRasterDataLayerGenerated {

    constructor(layer: any) {
        super(layer);
    }

}

export async function buildDotNetSingleParameterValueRasterDataLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSingleParameterValueRasterDataLayerGenerated } =
        await import('./singleParameterValueRasterDataLayer.gb');
    return await buildDotNetSingleParameterValueRasterDataLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsSingleParameterValueRasterDataLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSingleParameterValueRasterDataLayerGenerated } =
        await import('./singleParameterValueRasterDataLayer.gb');
    return await buildJsSingleParameterValueRasterDataLayerGenerated(dotNetObject, layerId, viewId);
}
