import { hasValue } from './arcGisJsInterop';
import type { ArcgisBasemapToggle } from '@arcgis/map-components/dist/components/arcgis-basemap-toggle';
import BasemapToggleWidgetGenerated from './basemapToggleWidget.gb';

export default class BasemapToggleWidgetWrapper extends BasemapToggleWidgetGenerated {

    constructor(widget: ArcgisBasemapToggle) {
        super(widget);
    }

}

export async function buildJsBasemapToggleWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    if (!hasValue(dotNetObject.nextBasemap)) {
        if (hasValue(dotNetObject.nextBasemapStyle)) {
            dotNetObject.nextBasemap = {
                style: {
                    name: dotNetObject.nextBasemapStyle
                }
            };
        }
    }
    
    const { buildJsBasemapToggleWidgetGenerated } = await import('./basemapToggleWidget.gb');
    return await buildJsBasemapToggleWidgetGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetBasemapToggleWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetBasemapToggleWidgetGenerated} = await import('./basemapToggleWidget.gb');
    return await buildDotNetBasemapToggleWidgetGenerated(jsObject, layerId, viewId);
}
