// override generated code in this file
import CSVLayerViewGenerated from './cSVLayerView.gb';
import type CSVLayerView from '@arcgis/core/views/layers/CSVLayerView';
import {hasValue, lookupJsGraphicById} from './geoBlazor';

export default class CSVLayerViewWrapper extends CSVLayerViewGenerated {

    constructor(component: CSVLayerView) {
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

export async function buildJsCSVLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCSVLayerViewGenerated } = await import('./cSVLayerView.gb');
    return await buildJsCSVLayerViewGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetCSVLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCSVLayerViewGenerated } = await import('./cSVLayerView.gb');
    return await buildDotNetCSVLayerViewGenerated(jsObject, layerId, viewId);
}
