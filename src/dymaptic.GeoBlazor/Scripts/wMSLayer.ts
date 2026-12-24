// override generated code in this file
import WMSLayerGenerated from './wMSLayer.gb';
import type WMSLayer from '@arcgis/core/layers/WMSLayer';
import {hasValue} from './geoBlazor';

export default class WMSLayerWrapper extends WMSLayerGenerated {

    constructor(layer: WMSLayer) {
        super(layer);
    }

    async load(signal: AbortSignal): Promise<any> {
        const options = {signal: signal};
        const result = await this.layer.load(options);
        return await buildDotNetWMSLayer(result, this.layerId, this.viewId);
    }

    async setSpatialReference(spatialReference: any): Promise<void> {
        const {buildJsSpatialReference} = await import('./spatialReference');
        this.layer.spatialReference = buildJsSpatialReference(spatialReference) as any;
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
}

export async function buildJsWMSLayer(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const {buildJsWMSLayerGenerated} = await import('./wMSLayer.gb');
    const jsWmsLayer = await buildJsWMSLayerGenerated(dotNetObject, layerId, viewId);
    if (hasValue(dotNetObject.sublayers) && dotNetObject.sublayers.length > 0) {
        // reload the selected sublayers to get all details from the server
        const currentJsSublayers = jsWmsLayer.sublayers;
        jsWmsLayer.sublayers = [];
        for (const sublayer of dotNetObject.sublayers) {
            // find by name
            let jsSublayer = jsWmsLayer.findSublayerByName(sublayer.name);
            if (!hasValue(jsSublayer)) {
                // find by id
                jsSublayer = jsWmsLayer.findSublayerById(sublayer.wMSSublayerId);
            }
            if (!hasValue(jsSublayer)) {
                // find in current sublayers by name
                // currentJsSublayers was just built from the dotNetObject.sublayers in the generated file
                // so this should always find a sublayer
                jsSublayer = currentJsSublayers.find(s => s.name === sublayer.name);
            }

            jsWmsLayer.sublayers.push(jsSublayer);
        }
    }

    return jsWmsLayer;
}

export async function buildDotNetWMSLayer(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const {buildDotNetWMSLayerGenerated} = await import('./wMSLayer.gb');
    return await buildDotNetWMSLayerGenerated(jsObject, layerId, viewId);
}
