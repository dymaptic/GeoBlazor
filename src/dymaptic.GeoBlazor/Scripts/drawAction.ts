// override generated code in this file
export async function buildDotNetDrawAction(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDrawActionGenerated } = await import('./drawAction.gb');
    return await buildDotNetDrawActionGenerated(jsObject, layerId, viewId);
}

export async function buildJsDrawAction(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDrawActionGenerated } = await import('./drawAction.gb');
    return await buildJsDrawActionGenerated(dotNetObject, layerId, viewId);
}
