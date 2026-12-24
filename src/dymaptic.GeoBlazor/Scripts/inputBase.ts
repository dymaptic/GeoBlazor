
export async function buildDotNetInputBase(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetInputBaseGenerated } = await import('./inputBase.gb');
    return await buildDotNetInputBaseGenerated(jsObject, layerId, viewId);
}

export async function buildJsInputBase(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsInputBaseGenerated } = await import('./inputBase.gb');
    return await buildJsInputBaseGenerated(dotNetObject, layerId, viewId);
}
