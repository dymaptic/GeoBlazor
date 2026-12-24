
export async function buildDotNetDirectionsViewModelProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDirectionsViewModelPropertiesGenerated } = await import('./directionsViewModelProperties.gb');
    return await buildDotNetDirectionsViewModelPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsDirectionsViewModelProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDirectionsViewModelPropertiesGenerated } = await import('./directionsViewModelProperties.gb');
    return await buildJsDirectionsViewModelPropertiesGenerated(dotNetObject, layerId, viewId);
}
