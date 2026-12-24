
export async function buildDotNetCIMMultipartColorRamp(jsObject: any): Promise<any> {
    const { buildDotNetCIMMultipartColorRampGenerated } = await import('./cIMMultipartColorRamp.gb');
    return await buildDotNetCIMMultipartColorRampGenerated(jsObject);
}

export async function buildJsCIMMultipartColorRamp(dotNetObject: any): Promise<any> {
    const { buildJsCIMMultipartColorRampGenerated } = await import('./cIMMultipartColorRamp.gb');
    return await buildJsCIMMultipartColorRampGenerated(dotNetObject);
}
