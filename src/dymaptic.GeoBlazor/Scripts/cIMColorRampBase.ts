
export async function buildDotNetCIMColorRampBase(jsObject: any): Promise<any> {
    const { buildDotNetCIMColorRampBaseGenerated } = await import('./cIMColorRampBase.gb');
    return await buildDotNetCIMColorRampBaseGenerated(jsObject);
}

export async function buildJsCIMColorRampBase(dotNetObject: any): Promise<any> {
    const { buildJsCIMColorRampBaseGenerated } = await import('./cIMColorRampBase.gb');
    return await buildJsCIMColorRampBaseGenerated(dotNetObject);
}
