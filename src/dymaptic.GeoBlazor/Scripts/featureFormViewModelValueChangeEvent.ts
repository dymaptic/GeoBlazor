
export async function buildDotNetFeatureFormViewModelValueChangeEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureFormViewModelValueChangeEventGenerated } =
        await import('./featureFormViewModelValueChangeEvent.gb');
    return await buildDotNetFeatureFormViewModelValueChangeEventGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeatureFormViewModelValueChangeEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureFormViewModelValueChangeEventGenerated } =
        await import('./featureFormViewModelValueChangeEvent.gb');
    return await buildJsFeatureFormViewModelValueChangeEventGenerated(dotNetObject, layerId, viewId);
}
