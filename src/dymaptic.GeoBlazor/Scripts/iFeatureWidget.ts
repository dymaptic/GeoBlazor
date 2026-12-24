export async function buildDotNetIFeatureWidget(jsObject: any): Promise<any> {
    try {
        const { buildDotNetFeatureWidget } = await import('./featureWidget');
        return await buildDotNetFeatureWidget(jsObject, null, null);
    } catch (e) {
        
        throw e;
    }
}
export async function buildJsIFeatureWidget(dotNetObject: any): Promise<any> {
    try {
        const { buildJsFeatureWidget } = await import('./featureWidget');
        return await buildJsFeatureWidget(dotNetObject, null, null);
    } catch (e) {
        
        throw e;
    }
}
