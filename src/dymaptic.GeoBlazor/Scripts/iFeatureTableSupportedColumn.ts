
export async function buildDotNetIFeatureTableSupportedColumn(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIFeatureTableSupportedColumnGenerated } = await import('./iFeatureTableSupportedColumn.gb');
    return await buildDotNetIFeatureTableSupportedColumnGenerated(jsObject, layerId, viewId);
}

export async function buildJsIFeatureTableSupportedColumn(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIFeatureTableSupportedColumnGenerated } = await import('./iFeatureTableSupportedColumn.gb');
    return await buildJsIFeatureTableSupportedColumnGenerated(dotNetObject, layerId, viewId);
}
