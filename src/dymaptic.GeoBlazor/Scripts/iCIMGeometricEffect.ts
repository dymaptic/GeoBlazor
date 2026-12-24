export async function buildDotNetICIMGeometricEffect(jsObject: any): Promise<any> {
    const { buildDotNetICIMGeometricEffectGenerated } = await import('./iCIMGeometricEffect.gb');
    return await buildDotNetICIMGeometricEffectGenerated(jsObject);
}

export async function buildJsICIMGeometricEffect(dotNetObject: any): Promise<any> {
    const { buildJsICIMGeometricEffectGenerated } = await import('./iCIMGeometricEffect.gb');
    return await buildJsICIMGeometricEffectGenerated(dotNetObject);
}
