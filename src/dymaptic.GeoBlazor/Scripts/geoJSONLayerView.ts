// override generated code in this file
import GeoJSONLayerViewGenerated from './geoJSONLayerView.gb';
import type GeoJSONLayerView from '@arcgis/core/views/layers/GeoJSONLayerView';
import {hasValue, lookupJsGraphicById} from './geoBlazor';
export default class GeoJSONLayerViewWrapper extends GeoJSONLayerViewGenerated {

    constructor(component: GeoJSONLayerView) {
        super(component);
    }

    highlightByGeoBlazorId(geoBlazorId: string): any {
        const graphic = lookupJsGraphicById(geoBlazorId, this.layerId, this.viewId);
        if (hasValue(graphic)) {
            return this.component.highlight(graphic!);
        }

        return null;
    }

    highlightByGeoBlazorIds(geoBlazorIds: string[]): any {
        const graphics : any[] = [];
        geoBlazorIds.forEach(i => {
            const graphic = lookupJsGraphicById(i, this.layerId, this.viewId);
            if (hasValue(graphic)) {
                graphics.push(graphic);
            }
        });
        if (graphics.length === 0) {
            return null;
        }
        return this.component.highlight(graphics);
    }
}

export async function buildJsGeoJSONLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGeoJSONLayerViewGenerated } = await import('./geoJSONLayerView.gb');
    return await buildJsGeoJSONLayerViewGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetGeoJSONLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGeoJSONLayerViewGenerated } = await import('./geoJSONLayerView.gb');
    return await buildDotNetGeoJSONLayerViewGenerated(jsObject, layerId, viewId);
}
