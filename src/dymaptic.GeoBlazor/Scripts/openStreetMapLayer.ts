// override generated code in this file

// Workaround for ESRI OpenStreetMapLayer issue with custom urlTemplate
// See: https://github.com/Esri/jsapi-resources/issues/562
// This bypasses the typical path used in other layers due to a known limitation
// If ESRI fixes this in a future release, we can remove this logic

import OpenStreetMapLayerGenerated from './openStreetMapLayer.gb';
import type OpenStreetMapLayer from '@arcgis/core/layers/OpenStreetMapLayer';
import {copyValuesIfExists, hasValue} from './geoBlazor';
export default class OpenStreetMapLayerWrapper extends OpenStreetMapLayerGenerated {

    constructor(layer: OpenStreetMapLayer) {
        super(layer);
    }

    async load(signal: AbortSignal): Promise<any> {
        const options = {signal: signal};
        const result = await this.layer.load(options);
        return await buildDotNetOpenStreetMapLayer(result, this.layerId, this.viewId);
    }
}
export async function buildJsOpenStreetMapLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsOpenStreetMapLayerGenerated } = await import('./openStreetMapLayer.gb');

    const hasUrlTemplate = await prepareUrlTemplate(dotNetObject);

    const osmLayer = await buildJsOpenStreetMapLayerGenerated(dotNetObject, layerId, viewId);

    if (hasUrlTemplate) {
        return createWebTileLayerFromOsmLayer(dotNetObject, layerId, viewId, osmLayer);
    }

    return osmLayer;
}

export async function buildDotNetOpenStreetMapLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetOpenStreetMapLayerGenerated } = await import('./openStreetMapLayer.gb');
    return await buildDotNetOpenStreetMapLayerGenerated(jsObject, layerId, viewId);
}

async function prepareUrlTemplate(dotNetObject: any): Promise<boolean> {
    if (!hasValue(dotNetObject.urlTemplate)) {
        return false;
    }

    dotNetObject.extraData = {
        urlTemplate: dotNetObject.urlTemplate,
        subDomains: dotNetObject.subDomains,
    };

    dotNetObject.urlTemplate = null;
    dotNetObject.subDomains = null;
    return true;
}

async function createWebTileLayerFromOsmLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null,
    osmLayer: any
) {
    const { buildJsWebTileLayerGenerated } = await import('./webTileLayer.gb');

    // The generated WebTileLayer builder dispatches on `geoBlazorClassName`, not `type`, so the DTO's
    // OpenStreetMapLayer identity has to change with it. Without this the builder dispatches back into
    // buildJsOpenStreetMapLayer, whose urlTemplate check calls this function again, and the two recurse
    // without bound until the map build (and with it the Blazor view render) never completes.
    dotNetObject.geoBlazorClassName = 'WebTileLayer';
    dotNetObject.type = 'web-tile';
    dotNetObject.urlTemplate = dotNetObject.extraData!.urlTemplate;
    dotNetObject.subDomains = dotNetObject.extraData!.subDomains;
    delete dotNetObject.extraData;

    const webTileLayer = await buildJsWebTileLayerGenerated(dotNetObject, layerId, viewId);

    copyValuesIfExists(osmLayer, webTileLayer,
        'blendMode',
        'copyright',
        'maxScale',
        'minScale',
        'fullExtent'
    );

    return webTileLayer;
}
