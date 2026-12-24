
export async function buildDotNetPrintTemplate(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPrintTemplateGenerated } = await import('./printTemplate.gb');
    return await buildDotNetPrintTemplateGenerated(jsObject, layerId, viewId);
}

export async function buildJsPrintTemplate(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPrintTemplateGenerated } = await import('./printTemplate.gb');
    return await buildJsPrintTemplateGenerated(dotNetObject, layerId, viewId);
}
