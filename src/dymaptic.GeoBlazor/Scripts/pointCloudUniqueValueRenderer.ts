export async function buildDotNetPointCloudUniqueValueRenderer(jsObject: any): Promise<any> {
    const { buildDotNetPointCloudUniqueValueRendererGenerated } = await import('./pointCloudUniqueValueRenderer.gb');
    return await buildDotNetPointCloudUniqueValueRendererGenerated(jsObject);
}

export async function buildJsPointCloudUniqueValueRenderer(dotNetObject: any): Promise<any> {
    const { buildJsPointCloudUniqueValueRendererGenerated } = await import('./pointCloudUniqueValueRenderer.gb');
    return await buildJsPointCloudUniqueValueRendererGenerated(dotNetObject);
}
