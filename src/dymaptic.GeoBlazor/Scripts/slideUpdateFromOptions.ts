
export async function buildDotNetSlideUpdateFromOptions(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSlideUpdateFromOptionsGenerated } = await import('./slideUpdateFromOptions.gb');
    return await buildDotNetSlideUpdateFromOptionsGenerated(jsObject, layerId, viewId);
}

export async function buildJsSlideUpdateFromOptions(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSlideUpdateFromOptionsGenerated } = await import('./slideUpdateFromOptions.gb');
    return await buildJsSlideUpdateFromOptionsGenerated(dotNetObject, layerId, viewId);
}
