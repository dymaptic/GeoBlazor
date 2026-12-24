export async function buildDotNetTableTemplateProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTableTemplatePropertiesGenerated } = await import('./tableTemplateProperties.gb');
    return await buildDotNetTableTemplatePropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsTableTemplateProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTableTemplatePropertiesGenerated } = await import('./tableTemplateProperties.gb');
    return await buildJsTableTemplatePropertiesGenerated(dotNetObject, layerId, viewId);
}
