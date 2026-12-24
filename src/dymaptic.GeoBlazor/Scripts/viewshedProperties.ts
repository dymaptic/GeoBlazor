import { buildDotNetViewshedPropertiesGenerated } from './viewshedProperties.gb';

export function buildDotNetViewshedProperties(jsObject: any): any {
    return buildDotNetViewshedPropertiesGenerated(jsObject);
}

export async function buildJsViewshedProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsViewshedPropertiesGenerated } = await import('./viewshedProperties.gb');
    return await buildJsViewshedPropertiesGenerated(dotNetObject, layerId, viewId);
}
