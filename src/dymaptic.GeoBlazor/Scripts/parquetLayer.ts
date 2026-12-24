// override generated code in this file
import ParquetLayerGenerated from './parquetLayer.gb';
import type ParquetLayer from '@arcgis/core/layers/ParquetLayer';

export default class ParquetLayerWrapper extends ParquetLayerGenerated {

    constructor(layer: ParquetLayer) {
        super(layer);
    }

}

export async function buildDotNetParquetLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetParquetLayerGenerated } = await import('./parquetLayer.gb');
    return await buildDotNetParquetLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsParquetLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsParquetLayerGenerated } = await import('./parquetLayer.gb');
    return await buildJsParquetLayerGenerated(dotNetObject, layerId, viewId);
}
