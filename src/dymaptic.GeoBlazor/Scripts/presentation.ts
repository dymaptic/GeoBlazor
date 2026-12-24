
export async function buildDotNetPresentation(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPresentationGenerated } = await import('./presentation.gb');
    return await buildDotNetPresentationGenerated(jsObject, layerId, viewId);
}

export async function buildJsPresentation(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPresentationGenerated } = await import('./presentation.gb');
    return await buildJsPresentationGenerated(dotNetObject, layerId, viewId);
}
