export async function buildDotNetBuildingFilterBlock(jsObject: any): Promise<any> {
    const { buildDotNetBuildingFilterBlockGenerated } = await import('./buildingFilterBlock.gb');
    return await buildDotNetBuildingFilterBlockGenerated(jsObject);
}

export async function buildJsBuildingFilterBlock(dotNetObject: any): Promise<any> {
    const { buildJsBuildingFilterBlockGenerated } = await import('./buildingFilterBlock.gb');
    return await buildJsBuildingFilterBlockGenerated(dotNetObject);
}
