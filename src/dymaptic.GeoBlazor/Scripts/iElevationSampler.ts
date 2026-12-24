export async function buildDotNetIElevationSampler(jsObject: any): Promise<any> {
    try {
        const { buildDotNetElevationSampler } = await import('./elevationSampler');
        return await buildDotNetElevationSampler(jsObject, null, null);
    } catch (e) {
        
        throw e;
    }
}
export async function buildJsIElevationSampler(dotNetObject: any): Promise<any> {
    try {
        const { buildJsElevationSampler } = await import('./elevationSampler');
        return await buildJsElevationSampler(dotNetObject, null, null);
    } catch (e) {
        
        throw e;
    }
}
