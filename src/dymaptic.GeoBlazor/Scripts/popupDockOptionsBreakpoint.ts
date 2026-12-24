
export async function buildDotNetPopupDockOptionsBreakpoint(jsObject: any): Promise<any> {
    const { buildDotNetPopupDockOptionsBreakpointGenerated } = await import('./popupDockOptionsBreakpoint.gb');
    return await buildDotNetPopupDockOptionsBreakpointGenerated(jsObject);
}

export async function buildJsPopupDockOptionsBreakpoint(dotNetObject: any): Promise<any> {
    const { buildJsPopupDockOptionsBreakpointGenerated } = await import('./popupDockOptionsBreakpoint.gb');
    return await buildJsPopupDockOptionsBreakpointGenerated(dotNetObject);
}
