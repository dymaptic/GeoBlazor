
export async function buildDotNetRasterInfoProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRasterInfoPropertiesGenerated } = await import('./rasterInfoProperties.gb');
    return await buildDotNetRasterInfoPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsRasterInfoProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRasterInfoPropertiesGenerated } = await import('./rasterInfoProperties.gb');
    return await buildJsRasterInfoPropertiesGenerated(dotNetObject, layerId, viewId);
}
