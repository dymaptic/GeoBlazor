
export async function buildDotNetIArcgisReferenceElement(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIArcgisReferenceElementGenerated } = await import('./iArcgisReferenceElement.gb');
    return await buildDotNetIArcgisReferenceElementGenerated(jsObject, layerId, viewId);
}

export async function buildJsIArcgisReferenceElement(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIArcgisReferenceElementGenerated } = await import('./iArcgisReferenceElement.gb');
    return await buildJsIArcgisReferenceElementGenerated(dotNetObject, layerId, viewId);
}
