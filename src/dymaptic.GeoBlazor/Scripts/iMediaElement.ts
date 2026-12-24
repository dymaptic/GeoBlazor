
export async function buildDotNetIMediaElement(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIMediaElementGenerated } = await import('./iMediaElement.gb');
    return await buildDotNetIMediaElementGenerated(jsObject, layerId, viewId);
}

export async function buildJsIMediaElement(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIMediaElementGenerated } = await import('./iMediaElement.gb');
    return await buildJsIMediaElementGenerated(dotNetObject, layerId, viewId);
}
