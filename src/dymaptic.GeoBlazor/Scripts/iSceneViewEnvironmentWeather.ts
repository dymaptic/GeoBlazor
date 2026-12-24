
export async function buildDotNetISceneViewEnvironmentWeather(jsObject: any): Promise<any> {
    const { buildDotNetISceneViewEnvironmentWeatherGenerated } = await import('./iSceneViewEnvironmentWeather.gb');
    return await buildDotNetISceneViewEnvironmentWeatherGenerated(jsObject);
}

export async function buildJsISceneViewEnvironmentWeather(dotNetObject: any): Promise<any> {
    const { buildJsISceneViewEnvironmentWeatherGenerated } = await import('./iSceneViewEnvironmentWeather.gb');
    return await buildJsISceneViewEnvironmentWeatherGenerated(dotNetObject);
}
