
export async function buildDotNetTargetOptionsBase(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTargetOptionsBaseGenerated } = await import('./targetOptionsBase.gb');
    return await buildDotNetTargetOptionsBaseGenerated(jsObject, layerId, viewId);
}

export async function buildJsTargetOptionsBase(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTargetOptionsBaseGenerated } = await import('./targetOptionsBase.gb');
    return await buildJsTargetOptionsBaseGenerated(dotNetObject, layerId, viewId);
}
