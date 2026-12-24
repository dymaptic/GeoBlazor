
export async function buildDotNetRouteSolveResultProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRouteSolveResultPropertiesGenerated } = await import('./routeSolveResultProperties.gb');
    return await buildDotNetRouteSolveResultPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsRouteSolveResultProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRouteSolveResultPropertiesGenerated } = await import('./routeSolveResultProperties.gb');
    return await buildJsRouteSolveResultPropertiesGenerated(dotNetObject, layerId, viewId);
}
