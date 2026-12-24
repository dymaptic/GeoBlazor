
export async function buildDotNetGraphicProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGraphicPropertiesGenerated } = await import('./graphicProperties.gb');
    return await buildDotNetGraphicPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsGraphicProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGraphicPropertiesGenerated } = await import('./graphicProperties.gb');
    return await buildJsGraphicPropertiesGenerated(dotNetObject, layerId, viewId);
}
