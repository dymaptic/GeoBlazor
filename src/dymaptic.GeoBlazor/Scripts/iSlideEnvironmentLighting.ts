export async function buildDotNetISlideEnvironmentLighting(jsObject: any): Promise<any> {
    const { buildDotNetISlideEnvironmentLightingGenerated } = await import('./iSlideEnvironmentLighting.gb');
    return await buildDotNetISlideEnvironmentLightingGenerated(jsObject);
}

export async function buildJsISlideEnvironmentLighting(dotNetObject: any): Promise<any> {
    const { buildJsISlideEnvironmentLightingGenerated } = await import('./iSlideEnvironmentLighting.gb');
    return await buildJsISlideEnvironmentLightingGenerated(dotNetObject);
}
