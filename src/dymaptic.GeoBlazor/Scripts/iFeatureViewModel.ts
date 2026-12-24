export async function buildDotNetIFeatureViewModel(jsObject: any): Promise<any> {
    try {
        const { buildDotNetFeatureViewModel } = await import('./featureViewModel');
        return await buildDotNetFeatureViewModel(jsObject, null, null);
    } catch (e) {
        
        throw e;
    }
}
export async function buildJsIFeatureViewModel(dotNetObject: any): Promise<any> {
    try {
        const { buildJsFeatureViewModel } = await import('./featureViewModel');
        return await buildJsFeatureViewModel(dotNetObject, null, null);
    } catch (e) {
        
        throw e;
    }
}
