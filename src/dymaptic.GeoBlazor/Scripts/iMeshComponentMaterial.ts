
export async function buildDotNetIMeshComponentMaterial(jsObject: any): Promise<any> {
    const { buildDotNetIMeshComponentMaterialGenerated } = await import('./iMeshComponentMaterial.gb');
    return await buildDotNetIMeshComponentMaterialGenerated(jsObject);
}

export async function buildJsIMeshComponentMaterial(dotNetObject: any): Promise<any> {
    const { buildJsIMeshComponentMaterialGenerated } = await import('./iMeshComponentMaterial.gb');
    return await buildJsIMeshComponentMaterialGenerated(dotNetObject);
}
