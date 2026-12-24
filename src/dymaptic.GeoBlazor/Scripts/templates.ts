export async function buildDotNetTemplates(jsObject: any): Promise<any> {
    const { buildDotNetTemplatesGenerated } = await import('./templates.gb');
    return await buildDotNetTemplatesGenerated(jsObject);
}

export async function buildJsTemplates(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsTemplatesGenerated } = await import('./templates.gb');
    return await buildJsTemplatesGenerated(dotNetObject, layerId, viewId);
}
