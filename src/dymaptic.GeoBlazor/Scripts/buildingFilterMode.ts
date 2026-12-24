
export async function buildDotNetBuildingFilterMode(jsObject: any): Promise<any> {
    const { buildDotNetBuildingFilterModeGenerated } = await import('./buildingFilterMode.gb');
    return await buildDotNetBuildingFilterModeGenerated(jsObject);
}

export async function buildJsBuildingFilterMode(dotNetObject: any): Promise<any> {
    const { buildJsBuildingFilterModeGenerated } = await import('./buildingFilterMode.gb');
    return await buildJsBuildingFilterModeGenerated(dotNetObject);
}
