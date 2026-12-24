
export async function buildDotNetPopupLayerInfo(jsObject: any): Promise<any> {
    const { buildDotNetPopupLayerInfoGenerated } = await import('./popupLayerInfo.gb');
    return await buildDotNetPopupLayerInfoGenerated(jsObject);
}

export async function buildJsPopupLayerInfo(dotNetObject: any): Promise<any> {
    const { buildJsPopupLayerInfoGenerated } = await import('./popupLayerInfo.gb');
    return await buildJsPopupLayerInfoGenerated(dotNetObject);
}
