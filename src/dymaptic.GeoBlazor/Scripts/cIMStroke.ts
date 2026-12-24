
export async function buildDotNetCIMStroke(jsObject: any): Promise<any> {
    const { buildDotNetCIMStrokeGenerated } = await import('./cIMStroke.gb');
    return await buildDotNetCIMStrokeGenerated(jsObject);
}

export async function buildJsCIMStroke(dotNetObject: any): Promise<any> {
    const { buildJsCIMStrokeGenerated } = await import('./cIMStroke.gb');
    return await buildJsCIMStrokeGenerated(dotNetObject);
}
