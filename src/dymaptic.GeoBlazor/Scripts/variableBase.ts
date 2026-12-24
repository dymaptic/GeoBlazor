
export async function buildDotNetVariableBase(jsObject: any): Promise<any> {
    const { buildDotNetVariableBaseGenerated } = await import('./variableBase.gb');
    return await buildDotNetVariableBaseGenerated(jsObject);
}

export async function buildJsVariableBase(dotNetObject: any): Promise<any> {
    const { buildJsVariableBaseGenerated } = await import('./variableBase.gb');
    return await buildJsVariableBaseGenerated(dotNetObject);
}
