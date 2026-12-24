// override generated code in this file
import MapImageLayerGenerated from './mapImageLayer.gb';
import type MapImageLayer from '@arcgis/core/layers/MapImageLayer';
import {hasValue} from './geoBlazor';

export default class MapImageLayerWrapper extends MapImageLayerGenerated {

    constructor(layer: MapImageLayer) {
        super(layer);
    }

    async fetchImage(extent: any,
        width: any,
        height: any,
        options: any): Promise<any> {
        const {buildJsExtent} = await import('./extent');
        const jsExtent = buildJsExtent(extent) as any;

        const image = await this.layer.fetchImage(jsExtent,
            width,
            height,
            options);

        if (!hasValue(image)) {
            return null;
        }
        return image;
    }

    async fetchImageAsString(extent: any,
        width: any,
        height: any,
        options: any): Promise<any> {
        const {buildJsExtent} = await import('./extent');
        const jsExtent = buildJsExtent(extent) as any;

        const image = await this.layer.fetchImage(jsExtent,
            width,
            height,
            options);

        if (!hasValue(image)) {
            return null;
        }
        return image.outerHTML;
    }

    async load(signal: AbortSignal): Promise<any> {
        const options = {signal: signal};
        const result = await this.layer.load(options);
        return await buildDotNetMapImageLayer(result, this.layerId, this.viewId);
    }
}

export async function buildJsMapImageLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsMapImageLayerGenerated} = await import('./mapImageLayer.gb');
    return await buildJsMapImageLayerGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetMapImageLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetMapImageLayerGenerated} = await import('./mapImageLayer.gb');
    return await buildDotNetMapImageLayerGenerated(jsObject, layerId, viewId);
}
