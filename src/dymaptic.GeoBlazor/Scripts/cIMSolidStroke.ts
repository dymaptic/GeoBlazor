export async function buildDotNetCIMSolidStroke(jsObject: any): Promise<any> {
    const { buildDotNetCIMSolidStrokeGenerated } = await import('./cIMSolidStroke.gb');
    return await buildDotNetCIMSolidStrokeGenerated(jsObject);
}

export async function buildJsCIMSolidStroke(dotNetObject: any): Promise<any> {
    const { buildJsCIMSolidStrokeGenerated } = await import('./cIMSolidStroke.gb');
    return await buildJsCIMSolidStrokeGenerated(dotNetObject);
}
