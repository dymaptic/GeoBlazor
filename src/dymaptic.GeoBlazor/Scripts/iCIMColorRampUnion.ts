
export async function buildDotNetICIMColorRampUnion(jsObject: any): Promise<any> {
    const { buildDotNetICIMColorRampUnionGenerated } = await import('./iCIMColorRampUnion.gb');
    return await buildDotNetICIMColorRampUnionGenerated(jsObject);
}

export async function buildJsICIMColorRampUnion(dotNetObject: any): Promise<any> {
    const { buildJsICIMColorRampUnionGenerated } = await import('./iCIMColorRampUnion.gb');
    return await buildJsICIMColorRampUnionGenerated(dotNetObject);
}
