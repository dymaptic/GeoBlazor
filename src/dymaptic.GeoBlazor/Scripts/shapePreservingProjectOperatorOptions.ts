
export async function buildDotNetShapePreservingProjectOperatorOptions(jsObject: any): Promise<any> {
    const { buildDotNetShapePreservingProjectOperatorOptionsGenerated } =
        await import('./shapePreservingProjectOperatorOptions.gb');
    return await buildDotNetShapePreservingProjectOperatorOptionsGenerated(jsObject);
}

export async function buildJsShapePreservingProjectOperatorOptions(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsShapePreservingProjectOperatorOptionsGenerated } =
        await import('./shapePreservingProjectOperatorOptions.gb');
    return await buildJsShapePreservingProjectOperatorOptionsGenerated(dotNetObject, layerId, viewId);
}
