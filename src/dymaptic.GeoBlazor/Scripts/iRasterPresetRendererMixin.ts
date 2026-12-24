
export async function buildDotNetIRasterPresetRendererMixin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIRasterPresetRendererMixinGenerated } = await import('./iRasterPresetRendererMixin.gb');
    return await buildDotNetIRasterPresetRendererMixinGenerated(jsObject, layerId, viewId);
}

export async function buildJsIRasterPresetRendererMixin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIRasterPresetRendererMixinGenerated } = await import('./iRasterPresetRendererMixin.gb');
    return await buildJsIRasterPresetRendererMixinGenerated(dotNetObject, layerId, viewId);
}
