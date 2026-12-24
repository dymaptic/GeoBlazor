export async function buildDotNetTemplate(jsObject: any): Promise<any> {
    const { buildDotNetTemplateGenerated } = await import('./template.gb');
    return await buildDotNetTemplateGenerated(jsObject);
}

export async function buildJsTemplate(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsTemplateGenerated } = await import('./template.gb');
    return await buildJsTemplateGenerated(dotNetObject, layerId, viewId);
}
