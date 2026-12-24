// override generated code in this file
import CatalogLayerListWidgetGenerated from './catalogLayerListWidget.gb';
import type { ArcgisCatalogLayerList } from '@arcgis/map-components/dist/components/arcgis-catalog-layer-list';

export default class CatalogLayerListWidgetWrapper extends CatalogLayerListWidgetGenerated {

    constructor(widget: ArcgisCatalogLayerList) {
        super(widget);
    }

}

export async function buildDotNetCatalogLayerListWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCatalogLayerListWidgetGenerated } = await import('./catalogLayerListWidget.gb');
    return await buildDotNetCatalogLayerListWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsCatalogLayerListWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCatalogLayerListWidgetGenerated } = await import('./catalogLayerListWidget.gb');
    return await buildJsCatalogLayerListWidgetGenerated(dotNetObject, layerId, viewId);
}
