
export async function buildDotNetFieldColumnProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFieldColumnPropertiesGenerated } = await import('./fieldColumnProperties.gb');
    return await buildDotNetFieldColumnPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsFieldColumnProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFieldColumnPropertiesGenerated } = await import('./fieldColumnProperties.gb');
    return await buildJsFieldColumnPropertiesGenerated(dotNetObject, layerId, viewId);
}
