export async function buildDotNetIGamepadSettings(jsObject: any): Promise<any> {
    try {
        const { buildDotNetGamepadSettings } = await import('./gamepadSettings');
        return await buildDotNetGamepadSettings(jsObject);
    } catch (e) {
        
        throw e;
    }
}
export async function buildJsIGamepadSettings(dotNetObject: any): Promise<any> {
    try {
        const { buildJsGamepadSettings } = await import('./gamepadSettings');
        return await buildJsGamepadSettings(dotNetObject);
    } catch (e) {
        
        throw e;
    }
}
