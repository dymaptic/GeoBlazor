
export async function buildDotNetFormTemplateProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFormTemplatePropertiesGenerated } = await import('./formTemplateProperties.gb');
    return await buildDotNetFormTemplatePropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsFormTemplateProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFormTemplatePropertiesGenerated } = await import('./formTemplateProperties.gb');
    return await buildJsFormTemplatePropertiesGenerated(dotNetObject, layerId, viewId);
}
