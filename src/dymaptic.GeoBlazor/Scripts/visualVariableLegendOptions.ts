export async function buildJsVisualVariableLegendOptions(dotNetObject: any): Promise<any> {
    const { buildJsVisualVariableLegendOptionsGenerated } = await import('./visualVariableLegendOptions.gb');
    return await buildJsVisualVariableLegendOptionsGenerated(dotNetObject);
}     

export async function buildDotNetVisualVariableLegendOptions(jsObject: any): Promise<any> {
    const { buildDotNetVisualVariableLegendOptionsGenerated } = await import('./visualVariableLegendOptions.gb');
    return await buildDotNetVisualVariableLegendOptionsGenerated(jsObject);
}
