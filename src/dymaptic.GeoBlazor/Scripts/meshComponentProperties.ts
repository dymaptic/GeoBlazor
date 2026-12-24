
export async function buildDotNetMeshComponentProperties(jsObject: any): Promise<any> {
    const { buildDotNetMeshComponentPropertiesGenerated } = await import('./meshComponentProperties.gb');
    return await buildDotNetMeshComponentPropertiesGenerated(jsObject);
}

export async function buildJsMeshComponentProperties(dotNetObject: any): Promise<any> {
    const { buildJsMeshComponentPropertiesGenerated } = await import('./meshComponentProperties.gb');
    return await buildJsMeshComponentPropertiesGenerated(dotNetObject);
}
