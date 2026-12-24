export async function buildDotNetSlidePopupInfo(jsObject: any): Promise<any> {
    const { buildDotNetSlidePopupInfoGenerated } = await import('./slidePopupInfo.gb');
    return await buildDotNetSlidePopupInfoGenerated(jsObject);
}

export async function buildJsSlidePopupInfo(dotNetObject: any): Promise<any> {
    const { buildJsSlidePopupInfoGenerated } = await import('./slidePopupInfo.gb');
    return await buildJsSlidePopupInfoGenerated(dotNetObject);
}
