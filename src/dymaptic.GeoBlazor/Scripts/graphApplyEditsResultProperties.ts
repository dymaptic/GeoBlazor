
export async function buildDotNetGraphApplyEditsResultProperties(jsObject: any): Promise<any> {
    const { buildDotNetGraphApplyEditsResultPropertiesGenerated } =
        await import('./graphApplyEditsResultProperties.gb');
    return await buildDotNetGraphApplyEditsResultPropertiesGenerated(jsObject);
}

export async function buildJsGraphApplyEditsResultProperties(dotNetObject: any): Promise<any> {
    const { buildJsGraphApplyEditsResultPropertiesGenerated } = await import('./graphApplyEditsResultProperties.gb');
    return await buildJsGraphApplyEditsResultPropertiesGenerated(dotNetObject);
}
