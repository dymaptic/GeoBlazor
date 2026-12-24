export async function buildJsRotationVariable(dotNetObject: any): Promise<any> {
    const { buildJsRotationVariableGenerated } = await import('./rotationVariable.gb');
    return await buildJsRotationVariableGenerated(dotNetObject);
}

export async function buildDotNetRotationVariable(jsObject: any): Promise<any> {
    const { buildDotNetRotationVariableGenerated } = await import('./rotationVariable.gb');
    return await buildDotNetRotationVariableGenerated(jsObject);
}
