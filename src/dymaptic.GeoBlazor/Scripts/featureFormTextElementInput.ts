export async function buildDotNetFeatureFormTextElementInput(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureFormTextElementInputGenerated } = await import('./featureFormTextElementInput.gb');
    return await buildDotNetFeatureFormTextElementInputGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeatureFormTextElementInput(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureFormTextElementInputGenerated } = await import('./featureFormTextElementInput.gb');
    return await buildJsFeatureFormTextElementInputGenerated(dotNetObject, layerId, viewId);
}
