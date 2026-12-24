import type Bookmark from '@arcgis/core/webmap/Bookmark';
import {hasValue} from './geoBlazor';

export async function buildDotNetBookmark(jsObject: any): Promise<any> {
    const {buildDotNetTimeExtent} = await import('./timeExtent');
    const {buildDotNetViewpoint} = await import('./viewpoint');

    return {
        name: jsObject.name,
        timeExtent: buildDotNetTimeExtent(jsObject.timeExtent),
        viewpoint: buildDotNetViewpoint(jsObject.viewpoint)
    };
}
export async function buildJsBookmark(dotNetObject: any): Promise<any> {
    if (dotNetObject === undefined || dotNetObject === null) return null;
    
    const { buildJsBookmarkGenerated } = await import('./bookmark.gb');
    const bookmark = await buildJsBookmarkGenerated(dotNetObject);

    if (hasValue(dotNetObject.thumbnail)) {
        //ArcGIS has this as an "object" with url property
        bookmark.thumbnail = {
            url: dotNetObject.thumbnail.url
        };
    }

    return bookmark as Bookmark;
}
