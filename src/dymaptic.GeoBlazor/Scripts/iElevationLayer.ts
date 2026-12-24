export async function buildDotNetIElevationLayer(jsObject: any): Promise<any> {
    try {
        const { buildDotNetElevationLayer } = await import('./elevationLayer');
        return await buildDotNetElevationLayer(jsObject, null, null);
    } catch (e) {
        
        throw e;
    }
}
export async function buildJsIElevationLayer(dotNetObject: any): Promise<any> {
    try {
        const { buildJsElevationLayer } = await import('./elevationLayer');
        return await buildJsElevationLayer(dotNetObject, null, null);
    } catch (e) {
        
        throw e;
    }
}
