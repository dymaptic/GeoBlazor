
export async function buildDotNetGroupByFunctionGrouping(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGroupByFunctionGroupingGenerated } = await import('./groupByFunctionGrouping.gb');
    return await buildDotNetGroupByFunctionGroupingGenerated(jsObject, layerId, viewId);
}

export async function buildJsGroupByFunctionGrouping(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGroupByFunctionGroupingGenerated } = await import('./groupByFunctionGrouping.gb');
    return await buildJsGroupByFunctionGroupingGenerated(dotNetObject, layerId, viewId);
}
