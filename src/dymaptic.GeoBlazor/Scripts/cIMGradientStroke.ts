
export async function buildDotNetCIMGradientStroke(jsObject: any): Promise<any> {
    const { buildDotNetCIMGradientStrokeGenerated } = await import('./cIMGradientStroke.gb');
    return await buildDotNetCIMGradientStrokeGenerated(jsObject);
}

export async function buildJsCIMGradientStroke(dotNetObject: any): Promise<any> {
    const { buildJsCIMGradientStrokeGenerated } = await import('./cIMGradientStroke.gb');
    return await buildJsCIMGradientStrokeGenerated(dotNetObject);
}
