export async function buildJsIView2D(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsIView2DGenerated } = await import('./iView2D.gb');
    return await buildJsIView2DGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetIView2D(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetIView2DGenerated } = await import('./iView2D.gb');
    return await buildDotNetIView2DGenerated(jsObject, layerId, viewId);
}
