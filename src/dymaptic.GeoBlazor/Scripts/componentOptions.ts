
export async function buildDotNetComponentOptions(jsObject: any): Promise<any> {
    const { buildDotNetComponentOptionsGenerated } = await import('./componentOptions.gb');
    return await buildDotNetComponentOptionsGenerated(jsObject);
}

export async function buildJsComponentOptions(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsComponentOptionsGenerated } = await import('./componentOptions.gb');
    return await buildJsComponentOptionsGenerated(dotNetObject, layerId, viewId);
}
