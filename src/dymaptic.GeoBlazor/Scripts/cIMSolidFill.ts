export async function buildDotNetCIMSolidFill(jsObject: any): Promise<any> {
    const { buildDotNetCIMSolidFillGenerated } = await import('./cIMSolidFill.gb');
    return await buildDotNetCIMSolidFillGenerated(jsObject);
}

export async function buildJsCIMSolidFill(dotNetObject: any): Promise<any> {
    const { buildJsCIMSolidFillGenerated } = await import('./cIMSolidFill.gb');
    return await buildJsCIMSolidFillGenerated(dotNetObject);
}
