
export async function buildDotNetMeshSymbol3D(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMeshSymbol3DGenerated } = await import('./meshSymbol3D.gb');
    return await buildDotNetMeshSymbol3DGenerated(jsObject, layerId, viewId);
}

export async function buildJsMeshSymbol3D(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMeshSymbol3DGenerated } = await import('./meshSymbol3D.gb');
    return await buildJsMeshSymbol3DGenerated(dotNetObject, layerId, viewId);
}
