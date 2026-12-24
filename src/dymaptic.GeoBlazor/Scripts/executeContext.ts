
export async function buildDotNetExecuteContext(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetExecuteContextGenerated } = await import('./executeContext.gb');
    return await buildDotNetExecuteContextGenerated(jsObject, layerId, viewId);
}

export async function buildJsExecuteContext(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsExecuteContextGenerated } = await import('./executeContext.gb');
    return await buildJsExecuteContextGenerated(dotNetObject, layerId, viewId);
}
