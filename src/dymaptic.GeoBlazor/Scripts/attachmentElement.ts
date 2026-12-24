export async function buildDotNetAttachmentElement(jsObject: any): Promise<any> {
    const { buildDotNetAttachmentElementGenerated } = await import('./attachmentElement.gb');
    return await buildDotNetAttachmentElementGenerated(jsObject);
}

export async function buildJsAttachmentElement(dotNetObject: any): Promise<any> {
    const { buildJsAttachmentElementGenerated } = await import('./attachmentElement.gb');
    return await buildJsAttachmentElementGenerated(dotNetObject);
}
