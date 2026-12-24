export async function buildDotNetComponentCompatible(jsObject: any): Promise<any> {
    const { buildDotNetComponentCompatibleGenerated } = await import('./componentCompatible.gb');
    return await buildDotNetComponentCompatibleGenerated(jsObject);
}

export async function buildJsComponentCompatible(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsComponentCompatibleGenerated } = await import('./componentCompatible.gb');
    return await buildJsComponentCompatibleGenerated(dotNetObject, layerId, viewId);
}
