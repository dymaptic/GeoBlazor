
export async function buildDotNetProfileVariableInstance(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetProfileVariableInstanceGenerated } = await import('./profileVariableInstance.gb');
    return await buildDotNetProfileVariableInstanceGenerated(jsObject, layerId, viewId);
}

export async function buildJsProfileVariableInstance(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsProfileVariableInstanceGenerated } = await import('./profileVariableInstance.gb');
    return await buildJsProfileVariableInstanceGenerated(dotNetObject, layerId, viewId);
}
