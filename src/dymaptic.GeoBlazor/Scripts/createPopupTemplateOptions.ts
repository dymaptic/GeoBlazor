
export async function buildDotNetCreatePopupTemplateOptions(jsObject: any): Promise<any> {
    const { buildDotNetCreatePopupTemplateOptionsGenerated } = await import('./createPopupTemplateOptions.gb');
    return await buildDotNetCreatePopupTemplateOptionsGenerated(jsObject);
}

export async function buildJsCreatePopupTemplateOptions(dotNetObject: any): Promise<any> {
    const { buildJsCreatePopupTemplateOptionsGenerated } = await import('./createPopupTemplateOptions.gb');
    return await buildJsCreatePopupTemplateOptionsGenerated(dotNetObject);
}
