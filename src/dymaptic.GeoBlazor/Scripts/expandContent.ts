export async function buildDotNetExpandContent(jsObject: any): Promise<any> {
    const { buildDotNetExpandContentGenerated } = await import('./expandContent.gb');
    return await buildDotNetExpandContentGenerated(jsObject);
}

export async function buildJsExpandContent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsExpandContentGenerated } = await import('./expandContent.gb');
    return await buildJsExpandContentGenerated(dotNetObject, layerId, viewId);
}
