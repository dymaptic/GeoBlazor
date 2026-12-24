
export async function buildDotNetITemplateSection(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetITemplateSectionGenerated } = await import('./iTemplateSection.gb');
    return await buildDotNetITemplateSectionGenerated(jsObject, layerId, viewId);
}

export async function buildJsITemplateSection(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsITemplateSectionGenerated } = await import('./iTemplateSection.gb');
    return await buildJsITemplateSectionGenerated(dotNetObject, layerId, viewId);
}
