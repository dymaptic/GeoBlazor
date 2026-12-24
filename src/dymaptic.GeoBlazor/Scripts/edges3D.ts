
export async function buildDotNetEdges3D(jsObject: any): Promise<any> {
    const { buildDotNetEdges3DGenerated } = await import('./edges3D.gb');
    return await buildDotNetEdges3DGenerated(jsObject);
}

export async function buildJsEdges3D(dotNetObject: any): Promise<any> {
    const { buildJsEdges3DGenerated } = await import('./edges3D.gb');
    return await buildJsEdges3DGenerated(dotNetObject);
}
