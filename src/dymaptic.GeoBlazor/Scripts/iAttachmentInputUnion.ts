
export async function buildDotNetIAttachmentInputUnion(jsObject: any): Promise<any> {
    const { buildDotNetIAttachmentInputUnionGenerated } = await import('./iAttachmentInputUnion.gb');
    return await buildDotNetIAttachmentInputUnionGenerated(jsObject);
}

export async function buildJsIAttachmentInputUnion(dotNetObject: any): Promise<any> {
    const { buildJsIAttachmentInputUnionGenerated } = await import('./iAttachmentInputUnion.gb');
    return await buildJsIAttachmentInputUnionGenerated(dotNetObject);
}
