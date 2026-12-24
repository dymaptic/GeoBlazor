export async function buildDotNetILineOfSightAnalysis(jsObject: any): Promise<any> {
    try {
        const { buildDotNetLineOfSightAnalysis } = await import('./lineOfSightAnalysis');
        return await buildDotNetLineOfSightAnalysis(jsObject, null, null);
    } catch (e) {
        
        throw e;
    }
}
export async function buildJsILineOfSightAnalysis(dotNetObject: any): Promise<any> {
    try {
        const { buildJsLineOfSightAnalysis } = await import('./lineOfSightAnalysis');
        return await buildJsLineOfSightAnalysis(dotNetObject, null, null);
    } catch (e) {
        
        throw e;
    }
}
