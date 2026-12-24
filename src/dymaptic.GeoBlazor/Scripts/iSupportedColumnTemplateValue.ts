
export async function buildDotNetISupportedColumnTemplateValue(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetISupportedColumnTemplateValueGenerated } = await import('./iSupportedColumnTemplateValue.gb');
    return await buildDotNetISupportedColumnTemplateValueGenerated(jsObject, layerId, viewId);
}

export async function buildJsISupportedColumnTemplateValue(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsISupportedColumnTemplateValueGenerated } = await import('./iSupportedColumnTemplateValue.gb');
    return await buildJsISupportedColumnTemplateValueGenerated(dotNetObject, layerId, viewId);
}
