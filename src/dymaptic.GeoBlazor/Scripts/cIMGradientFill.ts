
export async function buildDotNetCIMGradientFill(jsObject: any): Promise<any> {
    const { buildDotNetCIMGradientFillGenerated } = await import('./cIMGradientFill.gb');
    return await buildDotNetCIMGradientFillGenerated(jsObject);
}

export async function buildJsCIMGradientFill(dotNetObject: any): Promise<any> {
    const { buildJsCIMGradientFillGenerated } = await import('./cIMGradientFill.gb');
    return await buildJsCIMGradientFillGenerated(dotNetObject);
}
