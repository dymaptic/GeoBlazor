
export async function buildDotNetPointCloudRendererProperties(jsObject: any): Promise<any> {
    const { buildDotNetPointCloudRendererPropertiesGenerated } = await import('./pointCloudRendererProperties.gb');
    return await buildDotNetPointCloudRendererPropertiesGenerated(jsObject);
}

export async function buildJsPointCloudRendererProperties(dotNetObject: any): Promise<any> {
    const { buildJsPointCloudRendererPropertiesGenerated } = await import('./pointCloudRendererProperties.gb');
    return await buildJsPointCloudRendererPropertiesGenerated(dotNetObject);
}
