export async function buildDotNetColorVisualVariableResult(jsObject: any): Promise<any> {
    const { buildDotNetColorVisualVariableResultGenerated } = await import('./colorVisualVariableResult.gb');
    return await buildDotNetColorVisualVariableResultGenerated(jsObject);
}

export async function buildJsColorVisualVariableResult(dotNetObject: any): Promise<any> {
    const { buildJsColorVisualVariableResultGenerated } = await import('./colorVisualVariableResult.gb');
    return await buildJsColorVisualVariableResultGenerated(dotNetObject);
}
