
export async function buildDotNetISupportedColumnTemplates(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetISupportedColumnTemplatesGenerated } = await import('./iSupportedColumnTemplates.gb');
    return await buildDotNetISupportedColumnTemplatesGenerated(jsObject, layerId, viewId);
}

export async function buildJsISupportedColumnTemplates(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsISupportedColumnTemplatesGenerated } = await import('./iSupportedColumnTemplates.gb');
    return await buildJsISupportedColumnTemplatesGenerated(dotNetObject, layerId, viewId);
}
