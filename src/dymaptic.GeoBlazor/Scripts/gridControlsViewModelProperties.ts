export async function buildDotNetGridControlsViewModelProperties(jsObject: any): Promise<any> {
    const { buildDotNetGridControlsViewModelPropertiesGenerated } =
        await import('./gridControlsViewModelProperties.gb');
    return await buildDotNetGridControlsViewModelPropertiesGenerated(jsObject);
}

export async function buildJsGridControlsViewModelProperties(dotNetObject: any): Promise<any> {
    const { buildJsGridControlsViewModelPropertiesGenerated } = await import('./gridControlsViewModelProperties.gb');
    return await buildJsGridControlsViewModelPropertiesGenerated(dotNetObject);
}
