export async function buildDotNetIFeatureTemplate(jsObject: any): Promise<any> {
    try {
        const { buildDotNetFeatureTemplate } = await import('./featureTemplate');
        return await buildDotNetFeatureTemplate(jsObject, null, null);
    } catch (e) {
        
        throw e;
    }
}
export async function buildJsIFeatureTemplate(dotNetObject: any): Promise<any> {
    try {
        const { buildJsFeatureTemplate } = await import('./featureTemplate');
        return await buildJsFeatureTemplate(dotNetObject, null, null);
    } catch (e) {
        
        throw e;
    }
}
