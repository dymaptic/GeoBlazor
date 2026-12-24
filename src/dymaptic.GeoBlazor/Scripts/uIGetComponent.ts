export async function buildDotNetUIGetComponent(jsObject: any): Promise<any> {
    const { buildDotNetUIGetComponentGenerated } = await import('./uIGetComponent.gb');
    return await buildDotNetUIGetComponentGenerated(jsObject);
}

export async function buildJsUIGetComponent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUIGetComponentGenerated } = await import('./uIGetComponent.gb');
    return await buildJsUIGetComponentGenerated(dotNetObject, layerId, viewId);
}
