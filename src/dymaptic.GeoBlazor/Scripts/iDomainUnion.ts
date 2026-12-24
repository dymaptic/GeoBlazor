
export async function buildDotNetIDomainUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIDomainUnionGenerated } = await import('./iDomainUnion.gb');
    return await buildDotNetIDomainUnionGenerated(jsObject, layerId, viewId);
}

export async function buildJsIDomainUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIDomainUnionGenerated } = await import('./iDomainUnion.gb');
    return await buildJsIDomainUnionGenerated(dotNetObject, layerId, viewId);
}
