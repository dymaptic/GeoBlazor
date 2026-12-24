
export async function buildDotNetScaleRange(jsObject: any): Promise<any> {
    const { buildDotNetScaleRangeGenerated } = await import('./scaleRange.gb');
    return await buildDotNetScaleRangeGenerated(jsObject);
}

export async function buildJsScaleRange(dotNetObject: any): Promise<any> {
    const { buildJsScaleRangeGenerated } = await import('./scaleRange.gb');
    return await buildJsScaleRangeGenerated(dotNetObject);
}
