
export async function buildDotNetSupportingWidgetDefaults(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSupportingWidgetDefaultsGenerated } = await import('./supportingWidgetDefaults.gb');
    return await buildDotNetSupportingWidgetDefaultsGenerated(jsObject, layerId, viewId);
}

export async function buildJsSupportingWidgetDefaults(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSupportingWidgetDefaultsGenerated } = await import('./supportingWidgetDefaults.gb');
    return await buildJsSupportingWidgetDefaultsGenerated(dotNetObject, layerId, viewId);
}
