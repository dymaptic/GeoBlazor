
export async function buildDotNetLocalMediaElementSourceProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLocalMediaElementSourcePropertiesGenerated } =
        await import('./localMediaElementSourceProperties.gb');
    return await buildDotNetLocalMediaElementSourcePropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsLocalMediaElementSourceProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLocalMediaElementSourcePropertiesGenerated } =
        await import('./localMediaElementSourceProperties.gb');
    return await buildJsLocalMediaElementSourcePropertiesGenerated(dotNetObject, layerId, viewId);
}
