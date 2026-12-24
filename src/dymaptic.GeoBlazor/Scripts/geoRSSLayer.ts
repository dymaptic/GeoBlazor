// override generated code in this file
import GeoRSSLayerGenerated from './geoRSSLayer.gb';
import type GeoRSSLayer from '@arcgis/core/layers/GeoRSSLayer';
export default class GeoRSSLayerWrapper extends GeoRSSLayerGenerated {

    constructor(layer: GeoRSSLayer) {
        super(layer);
    }

    async load(signal: AbortSignal): Promise<any> {
        const options = {signal: signal};
        const result = await this.layer.load(options);
        return await buildDotNetGeoRSSLayer(result, this.layerId, this.viewId);
    }

    async getPointSymbol(): Promise<any> {
        switch (this.layer.pointSymbol?.type) {
            case 'picture-marker':
                const {buildDotNetPictureMarkerSymbol} = await import('./pictureMarkerSymbol');
                return await buildDotNetPictureMarkerSymbol(this.layer.pointSymbol);
            case 'simple-marker':
                const {buildDotNetSimpleMarkerSymbol} = await import('./simpleMarkerSymbol');
                return await buildDotNetSimpleMarkerSymbol(this.layer.pointSymbol);
        }
    }

    async setPointSymbol(value: any): Promise<void> {
        switch (value.type) {
            case 'picture-marker':
                const {buildJsPictureMarkerSymbol} = await import('./pictureMarkerSymbol');
                this.layer.pointSymbol = await buildJsPictureMarkerSymbol(value);
                break;
            case 'simple-marker':
                const {buildJsSimpleMarkerSymbol} = await import('./simpleMarkerSymbol');
                this.layer.pointSymbol = await buildJsSimpleMarkerSymbol(value);
                break;
        }
    }
}

export async function buildJsGeoRSSLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsGeoRSSLayerGenerated} = await import('./geoRSSLayer.gb');
    return await buildJsGeoRSSLayerGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetGeoRSSLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetGeoRSSLayerGenerated} = await import('./geoRSSLayer.gb');
    return await buildDotNetGeoRSSLayerGenerated(jsObject, layerId, viewId);
}
