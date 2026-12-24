export async function buildJsColorVariable(dotNetObject: any): Promise<any> {
    const { buildJsColorVariableGenerated } = await import('./colorVariable.gb');
    return await buildJsColorVariableGenerated(dotNetObject);
}     

export async function buildDotNetColorVariable(jsObject: any): Promise<any> {
    const { buildDotNetColorVariableGenerated } = await import('./colorVariable.gb');
    return await buildDotNetColorVariableGenerated(jsObject);
}
