
export async function buildDotNetICIMColorRamp(jsObject: any): Promise<any> {
    const { buildDotNetICIMColorRampGenerated } = await import('./iCIMColorRamp.gb');
    return await buildDotNetICIMColorRampGenerated(jsObject);
}

export async function buildJsICIMColorRamp(dotNetObject: any): Promise<any> {
    const { buildJsICIMColorRampGenerated } = await import('./iCIMColorRamp.gb');
    return await buildJsICIMColorRampGenerated(dotNetObject);
}
