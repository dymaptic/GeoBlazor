export async function buildDotNetOpacityVisualVariableResult(jsObject: any): Promise<any> {
    const { buildDotNetOpacityVisualVariableResultGenerated } = await import('./opacityVisualVariableResult.gb');
    return await buildDotNetOpacityVisualVariableResultGenerated(jsObject);
}

export async function buildJsOpacityVisualVariableResult(dotNetObject: any): Promise<any> {
    const { buildJsOpacityVisualVariableResultGenerated } = await import('./opacityVisualVariableResult.gb');
    return await buildJsOpacityVisualVariableResultGenerated(dotNetObject);
}
