import LineOfSightLayerViewGenerated from './lineOfSightLayerView.gb';
// override generated code in this file
import type LineOfSightLayerView from '@arcgis/core/views/layers/LineOfSightLayerView';

export async function buildDotNetLineOfSightLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLineOfSightLayerViewGenerated } = await import('./lineOfSightLayerView.gb');
    return await buildDotNetLineOfSightLayerViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsLineOfSightLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLineOfSightLayerViewGenerated } = await import('./lineOfSightLayerView.gb');
    return await buildJsLineOfSightLayerViewGenerated(dotNetObject, layerId, viewId);
}

export default class LineOfSightLayerViewWrapper extends LineOfSightLayerViewGenerated {

    constructor(component: LineOfSightLayerView) {
        super(component);
    }
    
}
