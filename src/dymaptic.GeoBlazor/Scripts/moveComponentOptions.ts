export async function buildDotNetMoveComponentOptions(jsObject: any): Promise<any> {
    const { buildDotNetMoveComponentOptionsGenerated } = await import('./moveComponentOptions.gb');
    return await buildDotNetMoveComponentOptionsGenerated(jsObject);
}

export async function buildJsMoveComponentOptions(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMoveComponentOptionsGenerated } = await import('./moveComponentOptions.gb');
    return await buildJsMoveComponentOptionsGenerated(dotNetObject, layerId, viewId);
}
