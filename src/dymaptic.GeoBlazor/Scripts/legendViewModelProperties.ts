
export async function buildDotNetLegendViewModelProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLegendViewModelPropertiesGenerated } = await import('./legendViewModelProperties.gb');
    return await buildDotNetLegendViewModelPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsLegendViewModelProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLegendViewModelPropertiesGenerated } = await import('./legendViewModelProperties.gb');
    return await buildJsLegendViewModelPropertiesGenerated(dotNetObject, layerId, viewId);
}
