// override generated code in this file
import ParquetLayerViewGenerated from './parquetLayerView.gb';
import type ParquetLayerView from '@arcgis/core/views/layers/ParquetLayerView';

export default class ParquetLayerViewWrapper extends ParquetLayerViewGenerated {

    constructor(component: ParquetLayerView) {
        super(component);
    }

}

export async function buildDotNetParquetLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetParquetLayerViewGenerated } = await import('./parquetLayerView.gb');
    return await buildDotNetParquetLayerViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsParquetLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsParquetLayerViewGenerated } = await import('./parquetLayerView.gb');
    return await buildJsParquetLayerViewGenerated(dotNetObject, layerId, viewId);
}
