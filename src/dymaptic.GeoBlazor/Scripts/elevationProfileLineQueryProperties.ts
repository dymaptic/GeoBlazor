
export async function buildDotNetElevationProfileLineQueryProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetElevationProfileLineQueryPropertiesGenerated } =
        await import('./elevationProfileLineQueryProperties.gb');
    return await buildDotNetElevationProfileLineQueryPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsElevationProfileLineQueryProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsElevationProfileLineQueryPropertiesGenerated } =
        await import('./elevationProfileLineQueryProperties.gb');
    return await buildJsElevationProfileLineQueryPropertiesGenerated(dotNetObject, layerId, viewId);
}
