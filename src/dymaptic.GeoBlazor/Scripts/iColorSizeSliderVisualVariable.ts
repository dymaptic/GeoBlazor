
export async function buildDotNetIColorSizeSliderVisualVariable(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIColorSizeSliderVisualVariableGenerated } = await import('./iColorSizeSliderVisualVariable.gb');
    return await buildDotNetIColorSizeSliderVisualVariableGenerated(jsObject, layerId, viewId);
}

export async function buildJsIColorSizeSliderVisualVariable(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIColorSizeSliderVisualVariableGenerated } = await import('./iColorSizeSliderVisualVariable.gb');
    return await buildJsIColorSizeSliderVisualVariableGenerated(dotNetObject, layerId, viewId);
}
