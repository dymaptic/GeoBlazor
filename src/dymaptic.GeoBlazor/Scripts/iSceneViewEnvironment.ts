export async function buildDotNetISceneViewEnvironment(jsObject: any): Promise<any> {
    try {
        const { buildDotNetSceneViewEnvironment } = await import('./sceneViewEnvironment');
        return await buildDotNetSceneViewEnvironment(jsObject);
    } catch (e) {
        
        throw e;
    }
}
export async function buildJsISceneViewEnvironment(dotNetObject: any): Promise<any> {
    try {
        const { buildJsSceneViewEnvironment } = await import('./sceneViewEnvironment');
        return await buildJsSceneViewEnvironment(dotNetObject);
    } catch (e) {
        
        throw e;
    }
}
