export async function buildDotNetCIMPictureStroke(jsObject: any): Promise<any> {
    const { buildDotNetCIMPictureStrokeGenerated } = await import('./cIMPictureStroke.gb');
    return await buildDotNetCIMPictureStrokeGenerated(jsObject);
}

export async function buildJsCIMPictureStroke(dotNetObject: any): Promise<any> {
    const { buildJsCIMPictureStrokeGenerated } = await import('./cIMPictureStroke.gb');
    return await buildJsCIMPictureStrokeGenerated(dotNetObject);
}
