
export async function buildDotNetPieChartScheme(jsObject: any): Promise<any> {
    const { buildDotNetPieChartSchemeGenerated } = await import('./pieChartScheme.gb');
    return await buildDotNetPieChartSchemeGenerated(jsObject);
}

export async function buildJsPieChartScheme(dotNetObject: any): Promise<any> {
    const { buildJsPieChartSchemeGenerated } = await import('./pieChartScheme.gb');
    return await buildJsPieChartSchemeGenerated(dotNetObject);
}
