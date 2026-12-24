
export async function buildDotNetFormatFunctionParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFormatFunctionParametersGenerated } = await import('./formatFunctionParameters.gb');
    return await buildDotNetFormatFunctionParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsFormatFunctionParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFormatFunctionParametersGenerated } = await import('./formatFunctionParameters.gb');
    return await buildJsFormatFunctionParametersGenerated(dotNetObject, layerId, viewId);
}
