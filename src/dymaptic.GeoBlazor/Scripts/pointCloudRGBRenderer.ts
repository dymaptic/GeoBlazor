export async function buildDotNetPointCloudRGBRenderer(jsObject: any): Promise<any> {
    const { buildDotNetPointCloudRGBRendererGenerated } = await import('./pointCloudRGBRenderer.gb');
    return await buildDotNetPointCloudRGBRendererGenerated(jsObject);
}

export async function buildJsPointCloudRGBRenderer(dotNetObject: any): Promise<any> {
    const { buildJsPointCloudRGBRendererGenerated } = await import('./pointCloudRGBRenderer.gb');
    return await buildJsPointCloudRGBRendererGenerated(dotNetObject);
}
