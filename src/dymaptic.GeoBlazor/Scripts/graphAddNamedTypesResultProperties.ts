
export async function buildDotNetGraphAddNamedTypesResultProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGraphAddNamedTypesResultPropertiesGenerated } =
        await import('./graphAddNamedTypesResultProperties.gb');
    return await buildDotNetGraphAddNamedTypesResultPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsGraphAddNamedTypesResultProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGraphAddNamedTypesResultPropertiesGenerated } =
        await import('./graphAddNamedTypesResultProperties.gb');
    return await buildJsGraphAddNamedTypesResultPropertiesGenerated(dotNetObject, layerId, viewId);
}
