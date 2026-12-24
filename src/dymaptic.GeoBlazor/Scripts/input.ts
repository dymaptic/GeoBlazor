
export async function buildDotNetInput(jsObject: any): Promise<any> {
    const { buildDotNetInputGenerated } = await import('./input.gb');
    return await buildDotNetInputGenerated(jsObject);
}

export async function buildJsInput(dotNetObject: any): Promise<any> {
    const { buildJsInputGenerated } = await import('./input.gb');
    return await buildJsInputGenerated(dotNetObject);
}
