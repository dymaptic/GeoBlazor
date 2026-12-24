import WfsUtilsGenerated from './wfsUtils.gb';
import * as wfsUtils from '@arcgis/core/layers/ogc/wfsUtils';
import WFSLayer from '@arcgis/core/layers/WFSLayer';
import { hasValue } from './geoBlazor';
import { buildDotNetWFSLayerInfo, buildJsWFSLayerInfo } from './wFSLayerInfo';
import { buildDotNetWFSLayer } from './wFSLayer';

export async function buildJsWfsUtils(
    _dotNetObject: any,
    _layerId: string | null,
    _viewId: string | null): Promise<any> {
    // NOT USED
}

export async function buildDotNetWfsUtils(
    _jsObject: any,
    _layerId: string | null,
    _viewId: string | null): Promise<any> {
    // NOT USED
}

export default class WfsUtilsWrapper extends WfsUtilsGenerated {

    constructor(_component?: any) {
        super(wfsUtils);
    }

    // Override the generated getWFSLayerInfo. GeoBlazor passes the WFS service `url` (a string) as the
    // first argument instead of the live capabilities object, because the ArcGIS `WFSCapabilities`
    // object contains a `readFeatureTypes()` function that cannot survive a DTO/JSON round-trip.
    // We re-fetch the live capabilities here via `getCapabilities`, then call the real
    // `getWFSLayerInfo` with the live object.
    async getWFSLayerInfo(url: any,
        name?: any | null,
        namespaceUri?: any | null,
        options?: any | null,
        signal?: AbortSignal): Promise<any> {
        options ??= {};
        options.signal = signal;
        const capabilities = await this.component.getCapabilities(url, { signal });
        const result = await this.component.getWFSLayerInfo(capabilities, name, namespaceUri, options);
        if (hasValue(result)) {
            return buildDotNetWFSLayerInfo(result);
        }

        return null;
    }

    // Override the generated getLayerFromLayerInfo. ArcGIS does not expose a `getLayerFromLayerInfo`
    // function on wfsUtils; instead a WFSLayer is constructed directly from a WFSLayerInfo via the
    // static `WFSLayer.fromWFSLayerInfo`. We rebuild the JS layer info from the incoming DTO, create
    // the layer, then convert it back to a .NET DTO.
    async getLayerFromLayerInfo(wfsLayerInfo: any,
        _signal?: AbortSignal): Promise<any> {
        const jsLayerInfo = buildJsWFSLayerInfo(wfsLayerInfo);
        const layer = WFSLayer.fromWFSLayerInfo(jsLayerInfo);
        if (hasValue(layer)) {
            return await buildDotNetWFSLayer(layer, this.layerId, this.viewId);
        }

        return null;
    }

}
