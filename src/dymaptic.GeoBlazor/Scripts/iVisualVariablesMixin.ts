
export async function buildDotNetIVisualVariablesMixin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIVisualVariablesMixinGenerated } = await import('./iVisualVariablesMixin.gb');
    return await buildDotNetIVisualVariablesMixinGenerated(jsObject, layerId, viewId);
}

export async function buildJsIVisualVariablesMixin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIVisualVariablesMixinGenerated } = await import('./iVisualVariablesMixin.gb');
    return await buildJsIVisualVariablesMixinGenerated(dotNetObject, layerId, viewId);
}
