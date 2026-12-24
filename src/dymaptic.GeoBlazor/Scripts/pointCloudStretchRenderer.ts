export async function buildDotNetPointCloudStretchRenderer(jsObject: any): Promise<any> {
    const { buildDotNetPointCloudStretchRendererGenerated } = await import('./pointCloudStretchRenderer.gb');
    return await buildDotNetPointCloudStretchRendererGenerated(jsObject);
}

export async function buildJsPointCloudStretchRenderer(dotNetObject: any): Promise<any> {
    const { buildJsPointCloudStretchRendererGenerated } = await import('./pointCloudStretchRenderer.gb');
    return await buildJsPointCloudStretchRendererGenerated(dotNetObject);
}
