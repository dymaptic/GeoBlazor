export async function buildDotNetIFormTemplate(jsObject: any): Promise<any> {
    try {
        const { buildDotNetFormTemplate } = await import('./formTemplate');
        return await buildDotNetFormTemplate(jsObject, null, null);
    } catch (e) {
        
        throw e;
    }
}
export async function buildJsIFormTemplate(dotNetObject: any): Promise<any> {
    try {
        const { buildJsFormTemplate } = await import('./formTemplate');
        return await buildJsFormTemplate(dotNetObject, null, null);
    } catch (e) {
        
        throw e;
    }
}
