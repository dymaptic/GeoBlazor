
export async function buildDotNetPieChartSchemes(jsObject: any): Promise<any> {
    const { buildDotNetPieChartSchemesGenerated } = await import('./pieChartSchemes.gb');
    return await buildDotNetPieChartSchemesGenerated(jsObject);
}

export async function buildJsPieChartSchemes(dotNetObject: any): Promise<any> {
    const { buildJsPieChartSchemesGenerated } = await import('./pieChartSchemes.gb');
    return await buildJsPieChartSchemesGenerated(dotNetObject);
}
