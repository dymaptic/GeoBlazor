
export async function buildDotNetIGridSupportedColumns(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIGridSupportedColumnsGenerated } = await import('./iGridSupportedColumns.gb');
    return await buildDotNetIGridSupportedColumnsGenerated(jsObject, layerId, viewId);
}

export async function buildJsIGridSupportedColumns(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIGridSupportedColumnsGenerated } = await import('./iGridSupportedColumns.gb');
    return await buildJsIGridSupportedColumnsGenerated(dotNetObject, layerId, viewId);
}
