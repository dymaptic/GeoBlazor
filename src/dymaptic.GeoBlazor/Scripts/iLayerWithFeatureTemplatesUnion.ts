
export async function buildDotNetILayerWithFeatureTemplatesUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetILayerWithFeatureTemplatesUnionGenerated } =
        await import('./iLayerWithFeatureTemplatesUnion.gb');
    return await buildDotNetILayerWithFeatureTemplatesUnionGenerated(jsObject, layerId, viewId);
}

export async function buildJsILayerWithFeatureTemplatesUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsILayerWithFeatureTemplatesUnionGenerated } = await import('./iLayerWithFeatureTemplatesUnion.gb');
    return await buildJsILayerWithFeatureTemplatesUnionGenerated(dotNetObject, layerId, viewId);
}
