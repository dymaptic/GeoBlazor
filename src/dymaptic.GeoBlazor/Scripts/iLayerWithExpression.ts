
export async function buildDotNetILayerWithExpression(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetILayerWithExpressionGenerated } = await import('./iLayerWithExpression.gb');
    return await buildDotNetILayerWithExpressionGenerated(jsObject, layerId, viewId);
}

export async function buildJsILayerWithExpression(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsILayerWithExpressionGenerated } = await import('./iLayerWithExpression.gb');
    return await buildJsILayerWithExpressionGenerated(dotNetObject, layerId, viewId);
}
