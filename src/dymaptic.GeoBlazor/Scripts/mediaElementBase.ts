export async function buildDotNetMediaElementBase(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMediaElementBaseGenerated } = await import('./mediaElementBase.gb');
    return await buildDotNetMediaElementBaseGenerated(jsObject, layerId, viewId);
}

export async function buildJsMediaElementBase(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMediaElementBaseGenerated } = await import('./mediaElementBase.gb');
    return await buildJsMediaElementBaseGenerated(dotNetObject, layerId, viewId);
}
