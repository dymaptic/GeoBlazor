export async function buildDotNetITableListWidget(jsObject: any): Promise<any> {
    try {
        const { buildDotNetTableListWidget } = await import('./tableListWidget');
        return await buildDotNetTableListWidget(jsObject, null, null);
    } catch (e) {
        
        throw e;
    }
}
export async function buildJsITableListWidget(dotNetObject: any): Promise<any> {
    try {
        const { buildJsTableListWidget } = await import('./tableListWidget');
        return await buildJsTableListWidget(dotNetObject, null, null);
    } catch (e) {
        
        throw e;
    }
}
