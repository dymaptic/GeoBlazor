
export async function buildDotNetTargetOptions2DBase(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTargetOptions2DBaseGenerated } = await import('./targetOptions2DBase.gb');
    return await buildDotNetTargetOptions2DBaseGenerated(jsObject, layerId, viewId);
}

export async function buildJsTargetOptions2DBase(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTargetOptions2DBaseGenerated } = await import('./targetOptions2DBase.gb');
    return await buildJsTargetOptions2DBaseGenerated(dotNetObject, layerId, viewId);
}
