
export async function buildDotNetArcadeServices(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetArcadeServicesGenerated } = await import('./arcadeServices.gb');
    return await buildDotNetArcadeServicesGenerated(jsObject, layerId, viewId);
}

export async function buildJsArcadeServices(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsArcadeServicesGenerated } = await import('./arcadeServices.gb');
    return await buildJsArcadeServicesGenerated(dotNetObject, layerId, viewId);
}
