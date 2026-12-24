// override generated code in this file
export async function buildJsWebDocument2D(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsWebDocument2DGenerated } = await import('./webDocument2D.gb');
    return await buildJsWebDocument2DGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetWebDocument2D(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetWebDocument2DGenerated } = await import('./webDocument2D.gb');
    return await buildDotNetWebDocument2DGenerated(jsObject, layerId, viewId);
}
