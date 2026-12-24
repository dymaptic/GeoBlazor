export async function buildDotNetGroupColumnTemplate(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGroupColumnTemplateGenerated } = await import('./groupColumnTemplate.gb');
    return await buildDotNetGroupColumnTemplateGenerated(jsObject, layerId, viewId);
}

export async function buildJsGroupColumnTemplate(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGroupColumnTemplateGenerated } = await import('./groupColumnTemplate.gb');
    return await buildJsGroupColumnTemplateGenerated(dotNetObject, layerId, viewId);
}
