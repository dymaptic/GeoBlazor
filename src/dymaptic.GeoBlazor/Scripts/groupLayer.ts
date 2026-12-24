// override generated code in this file
import {hasValue} from './geoBlazor';
import GroupLayerGenerated from './groupLayer.gb';
import type GroupLayer from '@arcgis/core/layers/GroupLayer';

export default class GroupLayerWrapper extends GroupLayerGenerated {

    constructor(layer: GroupLayer) {
        super(layer);
    }

    async load(signal: AbortSignal): Promise<any> {
        const options = {signal: signal};
        const result = await this.layer.load(options);
        return await buildDotNetGroupLayer(result, this.layerId, this.viewId);
    }
}

export async function buildJsGroupLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGroupLayerGenerated } = await import('./groupLayer.gb');
    return await buildJsGroupLayerGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetGroupLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGroupLayerGenerated } = await import('./groupLayer.gb');
    const dnGroupLayer = await buildDotNetGroupLayerGenerated(jsObject, layerId, viewId);
    if (hasValue(jsObject.layers)) {
        const { buildDotNetLayer } = await import('./layer');
        dnGroupLayer.layers =
            await Promise.all(
                jsObject.layers.map(async (layer: any) => await buildDotNetLayer(layer, layerId, viewId)));
    }
    
    return dnGroupLayer;
}
