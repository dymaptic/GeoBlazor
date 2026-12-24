
export async function buildDotNetISceneViewEnvironmentLighting(jsObject: any): Promise<any> {
    const { buildDotNetISceneViewEnvironmentLightingGenerated } = await import('./iSceneViewEnvironmentLighting.gb');
    return await buildDotNetISceneViewEnvironmentLightingGenerated(jsObject);
}

export async function buildJsISceneViewEnvironmentLighting(dotNetObject: any): Promise<any> {
    const { buildJsISceneViewEnvironmentLightingGenerated } = await import('./iSceneViewEnvironmentLighting.gb');
    return await buildJsISceneViewEnvironmentLightingGenerated(dotNetObject);
}
