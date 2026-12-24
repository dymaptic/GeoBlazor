export async function buildDotNetVisualVariablesResultBaseColor(jsObject: any): Promise<any> {
    const { buildDotNetVisualVariablesResultBaseColorGenerated } = await import('./visualVariablesResultBaseColor.gb');
    return await buildDotNetVisualVariablesResultBaseColorGenerated(jsObject);
}

export async function buildJsVisualVariablesResultBaseColor(dotNetObject: any): Promise<any> {
    const { buildJsVisualVariablesResultBaseColorGenerated } = await import('./visualVariablesResultBaseColor.gb');
    return await buildJsVisualVariablesResultBaseColorGenerated(dotNetObject);
}
