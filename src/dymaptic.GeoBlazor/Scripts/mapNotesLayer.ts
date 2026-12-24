// override generated code in this file
import MapNotesLayerGenerated from './mapNotesLayer.gb';
import type MapNotesLayer from '@arcgis/core/layers/MapNotesLayer';

export default class MapNotesLayerWrapper extends MapNotesLayerGenerated {

    constructor(layer: MapNotesLayer) {
        super(layer);
    }

}

export async function buildDotNetMapNotesLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMapNotesLayerGenerated } = await import('./mapNotesLayer.gb');
    return await buildDotNetMapNotesLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsMapNotesLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMapNotesLayerGenerated } = await import('./mapNotesLayer.gb');
    return await buildJsMapNotesLayerGenerated(dotNetObject, layerId, viewId);
}
