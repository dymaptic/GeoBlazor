
export async function buildDotNetIVisualVariableStop(jsObject: any): Promise<any> {
    const { buildDotNetIVisualVariableStopGenerated } = await import('./iVisualVariableStop.gb');
    return await buildDotNetIVisualVariableStopGenerated(jsObject);
}

export async function buildJsIVisualVariableStop(dotNetObject: any): Promise<any> {
    const { buildJsIVisualVariableStopGenerated } = await import('./iVisualVariableStop.gb');
    return await buildJsIVisualVariableStopGenerated(dotNetObject);
}
