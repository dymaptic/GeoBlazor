export async function buildDotNetIAttributeTableTemplate(jsObject: any): Promise<any> {
    try {
        const { buildDotNetAttributeTableTemplate } = await import('./attributeTableTemplate');
        return await buildDotNetAttributeTableTemplate(jsObject);
    } catch (e) {
        
        throw e;
    }
}
export async function buildJsIAttributeTableTemplate(dotNetObject: any): Promise<any> {
    try {
        const { buildJsAttributeTableTemplate } = await import('./attributeTableTemplate');
        return await buildJsAttributeTableTemplate(dotNetObject);
    } catch (e) {
        
        throw e;
    }
}
