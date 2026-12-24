import { buildDotNetViewshedGenerated } from './viewshed.gb';

export function buildDotNetViewshed(jsObject: any): any {
    return buildDotNetViewshedGenerated(jsObject);
}

export async function buildJsViewshed(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsViewshedGenerated } = await import('./viewshed.gb');
    return await buildJsViewshedGenerated(dotNetObject, layerId, viewId);
}
