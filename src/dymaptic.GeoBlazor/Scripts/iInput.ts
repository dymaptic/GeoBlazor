export async function buildDotNetIInput(jsObject: any): Promise<any> {
    try {
        const { buildDotNetInput } = await import('./input');
        return await buildDotNetInput(jsObject);
    } catch (e) {
        
        throw e;
    }
}
export async function buildJsIInput(dotNetObject: any): Promise<any> {
    try {
        const { buildJsInput } = await import('./input');
        return await buildJsInput(dotNetObject);
    } catch (e) {
        
        throw e;
    }
}
