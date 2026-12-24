
export async function buildDotNetFieldColumnTemplateProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFieldColumnTemplatePropertiesGenerated } = await import('./fieldColumnTemplateProperties.gb');
    return await buildDotNetFieldColumnTemplatePropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsFieldColumnTemplateProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFieldColumnTemplatePropertiesGenerated } = await import('./fieldColumnTemplateProperties.gb');
    return await buildJsFieldColumnTemplatePropertiesGenerated(dotNetObject, layerId, viewId);
}
