
export async function buildDotNetIStops(jsObject: any): Promise<any> {
    const { buildDotNetIStopsGenerated } = await import('./iStops.gb');
    return await buildDotNetIStopsGenerated(jsObject);
}

export async function buildJsIStops(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsIStopsGenerated } = await import('./iStops.gb');
    return await buildJsIStopsGenerated(dotNetObject, layerId, viewId);
}
