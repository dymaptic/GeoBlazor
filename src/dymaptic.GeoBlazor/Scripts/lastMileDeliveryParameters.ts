
export async function buildDotNetLastMileDeliveryParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLastMileDeliveryParametersGenerated } = await import('./lastMileDeliveryParameters.gb');
    return await buildDotNetLastMileDeliveryParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsLastMileDeliveryParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLastMileDeliveryParametersGenerated } = await import('./lastMileDeliveryParameters.gb');
    return await buildJsLastMileDeliveryParametersGenerated(dotNetObject, layerId, viewId);
}
