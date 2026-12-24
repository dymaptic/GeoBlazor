
export async function buildDotNetServiceAreaParametersProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetServiceAreaParametersPropertiesGenerated } =
        await import('./serviceAreaParametersProperties.gb');
    return await buildDotNetServiceAreaParametersPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsServiceAreaParametersProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsServiceAreaParametersPropertiesGenerated } = await import('./serviceAreaParametersProperties.gb');
    return await buildJsServiceAreaParametersPropertiesGenerated(dotNetObject, layerId, viewId);
}
