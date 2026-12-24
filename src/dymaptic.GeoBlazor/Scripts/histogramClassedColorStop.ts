
export async function buildDotNetHistogramClassedColorStop(jsObject: any): Promise<any> {
    const { buildDotNetHistogramClassedColorStopGenerated } = await import('./histogramClassedColorStop.gb');
    return await buildDotNetHistogramClassedColorStopGenerated(jsObject);
}

export async function buildJsHistogramClassedColorStop(dotNetObject: any): Promise<any> {
    const { buildJsHistogramClassedColorStopGenerated } = await import('./histogramClassedColorStop.gb');
    return await buildJsHistogramClassedColorStopGenerated(dotNetObject);
}
