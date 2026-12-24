export async function buildJsOpacityVariable(dotNetObject: any): Promise<any> {
    const { buildJsOpacityVariableGenerated } = await import('./opacityVariable.gb');
    return await buildJsOpacityVariableGenerated(dotNetObject);
}     

export async function buildDotNetOpacityVariable(jsObject: any): Promise<any> {
    const { buildDotNetOpacityVariableGenerated } = await import('./opacityVariable.gb');
    return await buildDotNetOpacityVariableGenerated(jsObject);
}
