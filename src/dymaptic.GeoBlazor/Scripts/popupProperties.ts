export async function buildDotNetPopupProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPopupPropertiesGenerated } = await import('./popupProperties.gb');
    return await buildDotNetPopupPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsPopupProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPopupPropertiesGenerated } = await import('./popupProperties.gb');
    return await buildJsPopupPropertiesGenerated(dotNetObject, layerId, viewId);
}
