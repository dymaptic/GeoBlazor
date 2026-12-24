
export async function buildDotNetPointCloudRenderer(jsObject: any): Promise<any> {
    const { buildDotNetPointCloudRendererGenerated } = await import('./pointCloudRenderer.gb');
    return await buildDotNetPointCloudRendererGenerated(jsObject);
}

export async function buildJsPointCloudRenderer(dotNetObject: any): Promise<any> {
    const { buildJsPointCloudRendererGenerated } = await import('./pointCloudRenderer.gb');
    return await buildJsPointCloudRendererGenerated(dotNetObject);
}
