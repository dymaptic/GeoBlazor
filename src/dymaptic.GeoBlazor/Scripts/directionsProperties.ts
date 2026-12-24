
export async function buildDotNetDirectionsProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDirectionsPropertiesGenerated } = await import('./directionsProperties.gb');
    return await buildDotNetDirectionsPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsDirectionsProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDirectionsPropertiesGenerated } = await import('./directionsProperties.gb');
    return await buildJsDirectionsPropertiesGenerated(dotNetObject, layerId, viewId);
}
