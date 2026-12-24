
export async function buildDotNetIElevationQuerySource(jsObject: any): Promise<any> {
    const { buildDotNetIElevationQuerySourceGenerated } = await import('./iElevationQuerySource.gb');
    return await buildDotNetIElevationQuerySourceGenerated(jsObject);
}

export async function buildJsIElevationQuerySource(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIElevationQuerySourceGenerated } = await import('./iElevationQuerySource.gb');
    return await buildJsIElevationQuerySourceGenerated(dotNetObject, layerId, viewId);
}
