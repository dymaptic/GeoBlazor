
export async function buildJsCustomTemplate(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCustomTemplateGenerated } = await import('./customTemplate.gb');
    return await buildJsCustomTemplateGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetCustomTemplate(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCustomTemplateGenerated } = await import('./customTemplate.gb');
    return await buildDotNetCustomTemplateGenerated(jsObject, layerId, viewId);
}
