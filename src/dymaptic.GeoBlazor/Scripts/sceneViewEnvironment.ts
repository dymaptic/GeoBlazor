export async function buildDotNetSceneViewEnvironment(jsObject: any): Promise<any> {
    const { buildDotNetSceneViewEnvironmentGenerated } = await import('./sceneViewEnvironment.gb');
    return await buildDotNetSceneViewEnvironmentGenerated(jsObject);
}

export async function buildJsSceneViewEnvironment(dotNetObject: any): Promise<any> {
    const { buildJsSceneViewEnvironmentGenerated } = await import('./sceneViewEnvironment.gb');
    return await buildJsSceneViewEnvironmentGenerated(dotNetObject);
}
