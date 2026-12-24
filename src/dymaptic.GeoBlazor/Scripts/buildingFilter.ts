export async function buildDotNetBuildingFilter(jsObject: any): Promise<any> {
    const { buildDotNetBuildingFilterGenerated } = await import('./buildingFilter.gb');
    return await buildDotNetBuildingFilterGenerated(jsObject);
}

export async function buildJsBuildingFilter(dotNetObject: any): Promise<any> {
    const { buildJsBuildingFilterGenerated } = await import('./buildingFilter.gb');
    return await buildJsBuildingFilterGenerated(dotNetObject);
}
