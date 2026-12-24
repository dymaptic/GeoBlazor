
export async function buildDotNetPopupDockOptions(jsObject: any): Promise<any> {
    const { buildDotNetPopupDockOptionsGenerated } = await import('./popupDockOptions.gb');
    return await buildDotNetPopupDockOptionsGenerated(jsObject);
}

export async function buildJsPopupDockOptions(dotNetObject: any): Promise<any> {
    const { buildJsPopupDockOptionsGenerated } = await import('./popupDockOptions.gb');
    return await buildJsPopupDockOptionsGenerated(dotNetObject);
}
