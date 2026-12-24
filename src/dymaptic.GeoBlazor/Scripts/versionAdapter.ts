
export async function buildDotNetVersionAdapter(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVersionAdapterGenerated } = await import('./versionAdapter.gb');
    return await buildDotNetVersionAdapterGenerated(jsObject, layerId, viewId);
}

export async function buildJsVersionAdapter(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVersionAdapterGenerated } = await import('./versionAdapter.gb');
    return await buildJsVersionAdapterGenerated(dotNetObject, layerId, viewId);
}
