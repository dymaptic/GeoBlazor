
export async function buildDotNetGeographicTransformationProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGeographicTransformationPropertiesGenerated } =
        await import('./geographicTransformationProperties.gb');
    return await buildDotNetGeographicTransformationPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsGeographicTransformationProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGeographicTransformationPropertiesGenerated } =
        await import('./geographicTransformationProperties.gb');
    return await buildJsGeographicTransformationPropertiesGenerated(dotNetObject, layerId, viewId);
}
