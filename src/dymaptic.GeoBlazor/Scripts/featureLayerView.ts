import FeatureLayerViewGenerated from './featureLayerView.gb';
import {hasValue, lookupJsGraphicById} from './geoBlazor';
export default class FeatureLayerViewWrapper extends FeatureLayerViewGenerated {
    
    constructor(component) {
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
export async function buildJsFeatureLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsFeatureLayerViewGenerated} = await import('./featureLayerView.gb');
    return await buildJsFeatureLayerViewGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetFeatureLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetFeatureLayerViewGenerated} = await import('./featureLayerView.gb');
    return await buildDotNetFeatureLayerViewGenerated(jsObject, layerId, viewId);
}
