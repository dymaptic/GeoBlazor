
export async function buildJsTemplateOptions(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTemplateOptionsGenerated } = await import('./templateOptions.gb');
    const jsTemplateOptions = await buildJsTemplateOptionsGenerated(dotNetObject, layerId, viewId);
    
    jsTemplateOptions.format = dotNetObject.format;
    
    return jsTemplateOptions;
}     

export async function buildDotNetTemplateOptions(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTemplateOptionsGenerated } = await import('./templateOptions.gb');
    const dnTemplateOptions = await buildDotNetTemplateOptionsGenerated(jsObject, layerId, viewId);
    dnTemplateOptions.format = jsObject.format;
    return dnTemplateOptions;
}
