export async function buildDotNetPointCloudClassBreaksRenderer(jsObject: any): Promise<any> {
    const { buildDotNetPointCloudClassBreaksRendererGenerated } = await import('./pointCloudClassBreaksRenderer.gb');
    return await buildDotNetPointCloudClassBreaksRendererGenerated(jsObject);
}

export async function buildJsPointCloudClassBreaksRenderer(dotNetObject: any): Promise<any> {
    const { buildJsPointCloudClassBreaksRendererGenerated } = await import('./pointCloudClassBreaksRenderer.gb');
    return await buildJsPointCloudClassBreaksRendererGenerated(dotNetObject);
}
