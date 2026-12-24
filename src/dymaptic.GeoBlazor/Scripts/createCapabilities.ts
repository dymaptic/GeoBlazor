
export async function buildDotNetCreateCapabilities(jsObject: any): Promise<any> {
    const { buildDotNetCreateCapabilitiesGenerated } = await import('./createCapabilities.gb');
    return await buildDotNetCreateCapabilitiesGenerated(jsObject);
}

export async function buildJsCreateCapabilities(dotNetObject: any): Promise<any> {
    const { buildJsCreateCapabilitiesGenerated } = await import('./createCapabilities.gb');
    return await buildJsCreateCapabilitiesGenerated(dotNetObject);
}
