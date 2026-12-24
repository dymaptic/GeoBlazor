export async function buildDotNetINavigation(jsObject: any): Promise<any> {
    try {
        const { buildDotNetNavigation } = await import('./navigation');
        return await buildDotNetNavigation(jsObject);
    } catch (e) {
        
        throw e;
    }
}
export async function buildJsINavigation(dotNetObject: any): Promise<any> {
    try {
        const { buildJsNavigation } = await import('./navigation');
        return await buildJsNavigation(dotNetObject);
    } catch (e) {
        
        throw e;
    }
}
