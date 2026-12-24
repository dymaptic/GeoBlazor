
export async function buildDotNetTemplatesGetTemplatesParams(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTemplatesGetTemplatesParamsGenerated } = await import('./templatesGetTemplatesParams.gb');
    return await buildDotNetTemplatesGetTemplatesParamsGenerated(jsObject, layerId, viewId);
}

export async function buildJsTemplatesGetTemplatesParams(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTemplatesGetTemplatesParamsGenerated } = await import('./templatesGetTemplatesParams.gb');
    return await buildJsTemplatesGetTemplatesParamsGenerated(dotNetObject, layerId, viewId);
}
