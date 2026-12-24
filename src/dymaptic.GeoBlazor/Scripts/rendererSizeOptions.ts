
export async function buildDotNetRendererSizeOptions(jsObject: any): Promise<any> {
    const { buildDotNetRendererSizeOptionsGenerated } = await import('./rendererSizeOptions.gb');
    return await buildDotNetRendererSizeOptionsGenerated(jsObject);
}

export async function buildJsRendererSizeOptions(dotNetObject: any): Promise<any> {
    const { buildJsRendererSizeOptionsGenerated } = await import('./rendererSizeOptions.gb');
    return await buildJsRendererSizeOptionsGenerated(dotNetObject);
}
