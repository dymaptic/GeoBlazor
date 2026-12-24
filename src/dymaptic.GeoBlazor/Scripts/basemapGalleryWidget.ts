// override generated code in this file
import type { ArcgisBasemapGallery } from '@arcgis/map-components/dist/components/arcgis-basemap-gallery';
import BasemapGalleryWidgetGenerated from './basemapGalleryWidget.gb';

export default class BasemapGalleryWidgetWrapper extends BasemapGalleryWidgetGenerated {

    constructor(widget: ArcgisBasemapGallery) {
        super(widget);
    }

}

export async function buildJsBasemapGalleryWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsBasemapGalleryWidgetGenerated} = await import('./basemapGalleryWidget.gb');
    return await buildJsBasemapGalleryWidgetGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetBasemapGalleryWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetBasemapGalleryWidgetGenerated} = await import('./basemapGalleryWidget.gb');
    return await buildDotNetBasemapGalleryWidgetGenerated(jsObject, layerId, viewId);
}
