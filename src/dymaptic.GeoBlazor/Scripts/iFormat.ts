export async function buildDotNetIFormat(jsObject: any): Promise<any> {
    try {
        const { buildDotNetFormat } = await import('./format');
        return await buildDotNetFormat(jsObject);
    } catch (e) {
        
        throw e;
    }
}
export async function buildJsIFormat(dotNetObject: any): Promise<any> {
    try {
        const { buildJsFormat } = await import('./format');
        return await buildJsFormat(dotNetObject);
    } catch (e) {
        
        throw e;
    }
}
