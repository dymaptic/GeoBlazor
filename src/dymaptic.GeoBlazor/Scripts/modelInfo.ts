
export async function buildDotNetModelInfo(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetModelInfoGenerated } = await import('./modelInfo.gb');
    return await buildDotNetModelInfoGenerated(jsObject, layerId, viewId);
}

export async function buildJsModelInfo(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsModelInfoGenerated } = await import('./modelInfo.gb');
    return await buildJsModelInfoGenerated(dotNetObject, layerId, viewId);
}
