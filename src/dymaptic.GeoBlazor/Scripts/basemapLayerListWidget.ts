// override generated code in this file
import BasemapLayerListWidgetGenerated from './basemapLayerListWidget.gb';
import type { ArcgisBasemapLayerList } from '@arcgis/map-components/dist/components/arcgis-basemap-layer-list';

export default class BasemapLayerListWidgetWrapper extends BasemapLayerListWidgetGenerated {

    constructor(widget: ArcgisBasemapLayerList) {
        super(widget);
    }

}

export async function buildJsBasemapLayerListWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBasemapLayerListWidgetGenerated } = await import('./basemapLayerListWidget.gb');
    return await buildJsBasemapLayerListWidgetGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetBasemapLayerListWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetBasemapLayerListWidgetGenerated} = await import('./basemapLayerListWidget.gb');
    return await buildDotNetBasemapLayerListWidgetGenerated(jsObject, layerId, viewId);
}
