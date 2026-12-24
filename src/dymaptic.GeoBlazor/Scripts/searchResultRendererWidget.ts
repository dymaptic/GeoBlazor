// override generated code in this file
import SearchResultRendererWidgetGenerated from './searchResultRendererWidget.gb';
import type { ArcgisSearchResultRenderer } from '@arcgis/map-components/dist/components/arcgis-search-result-renderer';

export default class SearchResultRendererWidgetWrapper extends SearchResultRendererWidgetGenerated {

    constructor(widget: ArcgisSearchResultRenderer) {
        super(widget);
    }
    
}

export async function buildJsSearchResultRendererWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSearchResultRendererWidgetGenerated } = await import('./searchResultRendererWidget.gb');
    return await buildJsSearchResultRendererWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetSearchResultRendererWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSearchResultRendererWidgetGenerated } = await import('./searchResultRendererWidget.gb');
    return await buildDotNetSearchResultRendererWidgetGenerated(jsObject, layerId, viewId);
}
