
export async function buildDotNetIArcGISView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIArcGISViewGenerated } = await import('./iArcGISView.gb');
    return await buildDotNetIArcGISViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsIArcGISView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIArcGISViewGenerated } = await import('./iArcGISView.gb');
    return await buildJsIArcGISViewGenerated(dotNetObject, layerId, viewId);
}
