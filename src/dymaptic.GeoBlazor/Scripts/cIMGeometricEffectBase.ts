export async function buildDotNetCIMGeometricEffectBase(jsObject: any): Promise<any> {
    const { buildDotNetCIMGeometricEffectBaseGenerated } = await import('./cIMGeometricEffectBase.gb');
    return await buildDotNetCIMGeometricEffectBaseGenerated(jsObject);
}

export async function buildJsCIMGeometricEffectBase(dotNetObject: any): Promise<any> {
    const { buildJsCIMGeometricEffectBaseGenerated } = await import('./cIMGeometricEffectBase.gb');
    return await buildJsCIMGeometricEffectBaseGenerated(dotNetObject);
}
