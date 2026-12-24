// override generated code in this file
import BasemapGalleryItemWidgetGenerated from './basemapGalleryItemWidget.gb';
import type { BasemapGalleryItemWidget } from '@arcgis/map-components/dist/components/arcgis-basemap-gallery-item';

export default class BasemapGalleryItemWidgetWrapper extends BasemapGalleryItemWidgetGenerated {

    constructor(widget: BasemapGalleryItemWidget) {
        super(widget);
    }
    
}

export async function buildDotNetBasemapGalleryItemWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBasemapGalleryItemWidgetGenerated } = await import('./basemapGalleryItemWidget.gb');
    return await buildDotNetBasemapGalleryItemWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsBasemapGalleryItemWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBasemapGalleryItemWidgetGenerated } = await import('./basemapGalleryItemWidget.gb');
    return await buildJsBasemapGalleryItemWidgetGenerated(dotNetObject, layerId, viewId);
}
