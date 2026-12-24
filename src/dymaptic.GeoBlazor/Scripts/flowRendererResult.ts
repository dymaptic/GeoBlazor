
export async function buildDotNetFlowRendererResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFlowRendererResultGenerated } = await import('./flowRendererResult.gb');
    return await buildDotNetFlowRendererResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsFlowRendererResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFlowRendererResultGenerated } = await import('./flowRendererResult.gb');
    return await buildJsFlowRendererResultGenerated(dotNetObject, layerId, viewId);
}
