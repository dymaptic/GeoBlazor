export async function buildDotNetTableTemplate(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTableTemplateGenerated } = await import('./tableTemplate.gb');
    return await buildDotNetTableTemplateGenerated(jsObject, layerId, viewId);
}

export async function buildJsTableTemplate(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTableTemplateGenerated } = await import('./tableTemplate.gb');
    return await buildJsTableTemplateGenerated(dotNetObject, layerId, viewId);
}
