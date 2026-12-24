
export async function buildDotNetIElement(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetIElementGenerated } = await import('./iElement.gb');
    return await buildDotNetIElementGenerated(jsObject, layerId, viewId);
}

export async function buildJsIElement(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsIElementGenerated } = await import('./iElement.gb');
    return await buildJsIElementGenerated(dotNetObject, layerId, viewId);
}
