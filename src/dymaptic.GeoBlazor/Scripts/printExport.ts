export async function buildJsPrintExport(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPrintExportGenerated } = await import('./printExport.gb');
    return await buildJsPrintExportGenerated(dotNetObject, layerId, viewId);
}
export async function buildDotNetPrintExport(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPrintExportGenerated } = await import('./printExport.gb');
    return await buildDotNetPrintExportGenerated(jsObject, layerId, viewId);
}
