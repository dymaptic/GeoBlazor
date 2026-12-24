export async function buildDotNetSpriteSourceImageInfo(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSpriteSourceImageInfoGenerated } = await import('./spriteSourceImageInfo.gb');
    return await buildDotNetSpriteSourceImageInfoGenerated(jsObject, layerId, viewId);
}

export async function buildJsSpriteSourceImageInfo(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSpriteSourceImageInfoGenerated } = await import('./spriteSourceImageInfo.gb');
    return await buildJsSpriteSourceImageInfoGenerated(dotNetObject, layerId, viewId);
}
