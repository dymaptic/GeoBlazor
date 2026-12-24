export async function buildDotNetCIMPictureFill(jsObject: any): Promise<any> {
    const { buildDotNetCIMPictureFillGenerated } = await import('./cIMPictureFill.gb');
    return await buildDotNetCIMPictureFillGenerated(jsObject);
}

export async function buildJsCIMPictureFill(dotNetObject: any): Promise<any> {
    const { buildJsCIMPictureFillGenerated } = await import('./cIMPictureFill.gb');
    return await buildJsCIMPictureFillGenerated(dotNetObject);
}
