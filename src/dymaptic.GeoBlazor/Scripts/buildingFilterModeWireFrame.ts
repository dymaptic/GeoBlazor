export async function buildDotNetBuildingFilterModeWireFrame(jsObject: any): Promise<any> {
    const { buildDotNetBuildingFilterModeWireFrameGenerated } = await import('./buildingFilterModeWireFrame.gb');
    return await buildDotNetBuildingFilterModeWireFrameGenerated(jsObject);
}

export async function buildJsBuildingFilterModeWireFrame(dotNetObject: any): Promise<any> {
    const { buildJsBuildingFilterModeWireFrameGenerated } = await import('./buildingFilterModeWireFrame.gb');
    return await buildJsBuildingFilterModeWireFrameGenerated(dotNetObject);
}
