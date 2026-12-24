
export async function buildDotNetCreateParameters(jsObject: any): Promise<any> {
    const { buildDotNetCreateParametersGenerated } = await import('./createParameters.gb');
    return await buildDotNetCreateParametersGenerated(jsObject);
}

export async function buildJsCreateParameters(dotNetObject: any): Promise<any> {
    const { buildJsCreateParametersGenerated } = await import('./createParameters.gb');
    return await buildJsCreateParametersGenerated(dotNetObject);
}
