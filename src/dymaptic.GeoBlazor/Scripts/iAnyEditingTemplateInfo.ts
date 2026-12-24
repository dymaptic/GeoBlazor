
export async function buildDotNetIAnyEditingTemplateInfo(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIAnyEditingTemplateInfoGenerated } = await import('./iAnyEditingTemplateInfo.gb');
    return await buildDotNetIAnyEditingTemplateInfoGenerated(jsObject, layerId, viewId);
}

export async function buildJsIAnyEditingTemplateInfo(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIAnyEditingTemplateInfoGenerated } = await import('./iAnyEditingTemplateInfo.gb');
    return await buildJsIAnyEditingTemplateInfoGenerated(dotNetObject, layerId, viewId);
}
