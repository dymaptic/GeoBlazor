
export async function buildDotNetIFeatureFormSupportedInput(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIFeatureFormSupportedInputGenerated } = await import('./iFeatureFormSupportedInput.gb');
    return await buildDotNetIFeatureFormSupportedInputGenerated(jsObject, layerId, viewId);
}

export async function buildJsIFeatureFormSupportedInput(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIFeatureFormSupportedInputGenerated } = await import('./iFeatureFormSupportedInput.gb');
    return await buildJsIFeatureFormSupportedInputGenerated(dotNetObject, layerId, viewId);
}
