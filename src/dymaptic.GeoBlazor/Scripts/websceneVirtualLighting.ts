export async function buildDotNetWebsceneVirtualLighting(jsObject: any): Promise<any> {
    const { buildDotNetWebsceneVirtualLightingGenerated } = await import('./websceneVirtualLighting.gb');
    return await buildDotNetWebsceneVirtualLightingGenerated(jsObject);
}

export async function buildJsWebsceneVirtualLighting(dotNetObject: any): Promise<any> {
    const { buildJsWebsceneVirtualLightingGenerated } = await import('./websceneVirtualLighting.gb');
    return await buildJsWebsceneVirtualLightingGenerated(dotNetObject);
}
