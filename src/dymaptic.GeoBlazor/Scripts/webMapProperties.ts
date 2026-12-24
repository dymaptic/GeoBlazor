
export async function buildDotNetWebMapProperties(jsObject: any): Promise<any> {
    const { buildDotNetWebMapPropertiesGenerated } = await import('./webMapProperties.gb');
    return await buildDotNetWebMapPropertiesGenerated(jsObject);
}

export async function buildJsWebMapProperties(dotNetObject: any): Promise<any> {
    const { buildJsWebMapPropertiesGenerated } = await import('./webMapProperties.gb');
    return await buildJsWebMapPropertiesGenerated(dotNetObject);
}
