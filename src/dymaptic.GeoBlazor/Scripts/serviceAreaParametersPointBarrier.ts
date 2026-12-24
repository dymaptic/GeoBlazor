
export async function buildDotNetServiceAreaParametersPointBarrier(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetServiceAreaParametersPointBarrierGenerated } =
        await import('./serviceAreaParametersPointBarrier.gb');
    return await buildDotNetServiceAreaParametersPointBarrierGenerated(jsObject, layerId, viewId);
}

export async function buildJsServiceAreaParametersPointBarrier(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsServiceAreaParametersPointBarrierGenerated } =
        await import('./serviceAreaParametersPointBarrier.gb');
    return await buildJsServiceAreaParametersPointBarrierGenerated(dotNetObject, layerId, viewId);
}
