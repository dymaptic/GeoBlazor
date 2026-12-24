
export async function buildDotNetFormTemplate(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFormTemplateGenerated } = await import('./formTemplate.gb');
    return await buildDotNetFormTemplateGenerated(jsObject, layerId, viewId);
}

export async function buildJsFormTemplate(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFormTemplateGenerated } = await import('./formTemplate.gb');
    return await buildJsFormTemplateGenerated(dotNetObject, layerId, viewId);
}
