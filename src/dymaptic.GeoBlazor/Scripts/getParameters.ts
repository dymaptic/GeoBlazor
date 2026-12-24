
export async function buildDotNetGetParameters(jsObject: any): Promise<any> {
    const { buildDotNetGetParametersGenerated } = await import('./getParameters.gb');
    return await buildDotNetGetParametersGenerated(jsObject);
}

export async function buildJsGetParameters(dotNetObject: any, viewId: string | null): Promise<any> {
    const { buildJsGetParametersGenerated } = await import('./getParameters.gb');
    return await buildJsGetParametersGenerated(dotNetObject, viewId);
}
