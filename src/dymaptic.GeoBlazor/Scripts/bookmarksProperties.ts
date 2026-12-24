import { buildDotNetBookmarksPropertiesGenerated } from './bookmarksProperties.gb';

export function buildDotNetBookmarksProperties(jsObject: any): any {
    return buildDotNetBookmarksPropertiesGenerated(jsObject);
}

export async function buildJsBookmarksProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBookmarksPropertiesGenerated } = await import('./bookmarksProperties.gb');
    return await buildJsBookmarksPropertiesGenerated(dotNetObject, layerId, viewId);
}
