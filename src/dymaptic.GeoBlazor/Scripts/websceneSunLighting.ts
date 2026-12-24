export async function buildDotNetWebsceneSunLighting(jsObject: any): Promise<any> {
    const { buildDotNetWebsceneSunLightingGenerated } = await import('./websceneSunLighting.gb');
    return await buildDotNetWebsceneSunLightingGenerated(jsObject);
}

export async function buildJsWebsceneSunLighting(dotNetObject: any): Promise<any> {
    const { buildJsWebsceneSunLightingGenerated } = await import('./websceneSunLighting.gb');
    return await buildJsWebsceneSunLightingGenerated(dotNetObject);
}
