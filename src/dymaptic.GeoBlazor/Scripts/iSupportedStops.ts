
export async function buildDotNetISupportedStops(jsObject: any): Promise<any> {
    const { buildDotNetISupportedStopsGenerated } = await import('./iSupportedStops.gb');
    return await buildDotNetISupportedStopsGenerated(jsObject);
}

export async function buildJsISupportedStops(dotNetObject: any): Promise<any> {
    const { buildJsISupportedStopsGenerated } = await import('./iSupportedStops.gb');
    return await buildJsISupportedStopsGenerated(dotNetObject);
}
