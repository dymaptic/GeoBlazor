
export async function buildDotNetVisualVariablesParamsBaseColorOptions(jsObject: any): Promise<any> {
    const { buildDotNetVisualVariablesParamsBaseColorOptionsGenerated } =
        await import('./visualVariablesParamsBaseColorOptions.gb');
    return await buildDotNetVisualVariablesParamsBaseColorOptionsGenerated(jsObject);
}

export async function buildJsVisualVariablesParamsBaseColorOptions(dotNetObject: any): Promise<any> {
    const { buildJsVisualVariablesParamsBaseColorOptionsGenerated } =
        await import('./visualVariablesParamsBaseColorOptions.gb');
    return await buildJsVisualVariablesParamsBaseColorOptionsGenerated(dotNetObject);
}
