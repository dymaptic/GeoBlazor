export async function buildDotNetGroupColumnTemplateProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGroupColumnTemplatePropertiesGenerated } = await import('./groupColumnTemplateProperties.gb');
    return await buildDotNetGroupColumnTemplatePropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsGroupColumnTemplateProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGroupColumnTemplatePropertiesGenerated } = await import('./groupColumnTemplateProperties.gb');
    return await buildJsGroupColumnTemplatePropertiesGenerated(dotNetObject, layerId, viewId);
}
