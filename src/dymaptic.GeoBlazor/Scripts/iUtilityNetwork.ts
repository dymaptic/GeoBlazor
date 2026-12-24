export async function buildDotNetIUtilityNetwork(jsObject: any): Promise<any> {
    try {
        const { buildDotNetUtilityNetwork } = await import('./utilityNetwork');
        return await buildDotNetUtilityNetwork(jsObject, null, null);
    } catch (e) {
        
        throw e;
    }
}
export async function buildJsIUtilityNetwork(dotNetObject: any): Promise<any> {
    try {
        const { buildJsUtilityNetwork } = await import('./utilityNetwork');
        return await buildJsUtilityNetwork(dotNetObject, null, null);
    } catch (e) {
        
        throw e;
    }
}
