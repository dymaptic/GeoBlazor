export async function buildDotNetCIMObjectMarker3D(jsObject: any): Promise<any> {
    const { buildDotNetCIMObjectMarker3DGenerated } = await import('./cIMObjectMarker3D.gb');
    return await buildDotNetCIMObjectMarker3DGenerated(jsObject);
}

export async function buildJsCIMObjectMarker3D(dotNetObject: any): Promise<any> {
    const { buildJsCIMObjectMarker3DGenerated } = await import('./cIMObjectMarker3D.gb');
    return await buildJsCIMObjectMarker3DGenerated(dotNetObject);
}
