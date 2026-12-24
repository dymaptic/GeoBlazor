export async function buildDotNetPopupViewModelContent(jsObject: any): Promise<any> {
    const { buildDotNetPopupViewModelContentGenerated } = await import('./popupViewModelContent.gb');
    return await buildDotNetPopupViewModelContentGenerated(jsObject);
}

export async function buildJsPopupViewModelContent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPopupViewModelContentGenerated } = await import('./popupViewModelContent.gb');
    return await buildJsPopupViewModelContentGenerated(dotNetObject, layerId, viewId);
}
