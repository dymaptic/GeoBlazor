// override generated code in this file
import TileLayerGenerated from './tileLayer.gb';
import type TileLayer from '@arcgis/core/layers/TileLayer';
import {hasValue} from './geoBlazor';

export default class TileLayerWrapper extends TileLayerGenerated {

    constructor(layer: TileLayer) {
        super(layer);
    }

    async load(signal: AbortSignal): Promise<any> {
        const options = {signal: signal};
        const result = await this.layer.load(options);
        return await buildDotNetTileLayer(result, this.layerId, this.viewId);
    }
}

export async function buildJsTileLayer(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const {buildJsTileLayerGenerated} = await import('./tileLayer.gb');
    const jsObject = await buildJsTileLayerGenerated(dotNetObject, layerId, viewId);

    if (hasValue(dotNetObject.url)) {
        jsObject.url = dotNetObject.url;
    }
    
    return jsObject;
}

export async function buildDotNetTileLayer(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const {buildDotNetTileLayerGenerated} = await import('./tileLayer.gb');
    return await buildDotNetTileLayerGenerated(jsObject, layerId, viewId);
}
