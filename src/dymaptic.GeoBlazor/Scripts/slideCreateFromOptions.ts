
export async function buildDotNetSlideCreateFromOptions(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSlideCreateFromOptionsGenerated } = await import('./slideCreateFromOptions.gb');
    return await buildDotNetSlideCreateFromOptionsGenerated(jsObject, layerId, viewId);
}

export async function buildJsSlideCreateFromOptions(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSlideCreateFromOptionsGenerated } = await import('./slideCreateFromOptions.gb');
    return await buildJsSlideCreateFromOptionsGenerated(dotNetObject, layerId, viewId);
}
