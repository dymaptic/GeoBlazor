
export async function buildDotNetStopsByInterval(jsObject: any): Promise<any> {
    const { buildDotNetStopsByIntervalGenerated } = await import('./stopsByInterval.gb');
    return await buildDotNetStopsByIntervalGenerated(jsObject);
}

export async function buildJsStopsByInterval(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsStopsByIntervalGenerated } = await import('./stopsByInterval.gb');
    return await buildJsStopsByIntervalGenerated(dotNetObject, layerId, viewId);
}
