export async function buildJsPieChartRenderer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPieChartRendererGenerated } = await import('./pieChartRenderer.gb');
    const jsObject = await buildJsPieChartRendererGenerated(dotNetObject, layerId, viewId);
    
    if (jsObject.attributes === null) {
        jsObject.attributes = [];
    }
    
    return jsObject;
}     

export async function buildDotNetPieChartRenderer(jsObject: any): Promise<any> {
    const { buildDotNetPieChartRendererGenerated } = await import('./pieChartRenderer.gb');
    return await buildDotNetPieChartRendererGenerated(jsObject);
}
