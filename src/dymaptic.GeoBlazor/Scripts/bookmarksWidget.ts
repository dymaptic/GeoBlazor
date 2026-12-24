import BookmarksWidgetGenerated from './bookmarksWidget.gb';
import type { ArcgisBookmarks } from '@arcgis/map-components/dist/components/arcgis-bookmarks';

export default class BookmarksWidgetWrapper extends BookmarksWidgetGenerated {

    constructor(widget: ArcgisBookmarks) {
        super(widget);
    }

}

export async function buildJsBookmarksWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsBookmarksWidgetGenerated} = await import('./bookmarksWidget.gb');
    return await buildJsBookmarksWidgetGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetBookmarksWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetBookmarksWidgetGenerated} = await import('./bookmarksWidget.gb');
    return await buildDotNetBookmarksWidgetGenerated(jsObject, layerId, viewId);
}
