
export async function buildDotNetUpdateElevationWithSampler(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUpdateElevationWithSamplerGenerated } = await import('./updateElevationWithSampler.gb');
    return await buildDotNetUpdateElevationWithSamplerGenerated(jsObject, layerId, viewId);
}

export async function buildJsUpdateElevationWithSampler(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUpdateElevationWithSamplerGenerated } = await import('./updateElevationWithSampler.gb');
    return await buildJsUpdateElevationWithSamplerGenerated(dotNetObject, layerId, viewId);
}
