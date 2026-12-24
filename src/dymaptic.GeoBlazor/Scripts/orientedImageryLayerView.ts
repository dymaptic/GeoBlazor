// override generated code in this file
import OrientedImageryLayerViewGenerated from './orientedImageryLayerView.gb';
import type OrientedImageryLayerView from '@arcgis/core/views/layers/OrientedImageryLayerView';

export default class OrientedImageryLayerViewWrapper extends OrientedImageryLayerViewGenerated {

    constructor(component: OrientedImageryLayerView) {
        super(component);
    }

}

export async function buildDotNetOrientedImageryLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetOrientedImageryLayerViewGenerated } = await import('./orientedImageryLayerView.gb');
    return await buildDotNetOrientedImageryLayerViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsOrientedImageryLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsOrientedImageryLayerViewGenerated } = await import('./orientedImageryLayerView.gb');
    return await buildJsOrientedImageryLayerViewGenerated(dotNetObject, layerId, viewId);
}
