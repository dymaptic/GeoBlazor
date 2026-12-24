
export async function buildDotNetTargetOptions3DBase(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTargetOptions3DBaseGenerated } = await import('./targetOptions3DBase.gb');
    return await buildDotNetTargetOptions3DBaseGenerated(jsObject, layerId, viewId);
}

export async function buildJsTargetOptions3DBase(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTargetOptions3DBaseGenerated } = await import('./targetOptions3DBase.gb');
    return await buildJsTargetOptions3DBaseGenerated(dotNetObject, layerId, viewId);
}
