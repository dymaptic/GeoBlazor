
export async function buildDotNetHistogramContinuousColorStop(jsObject: any): Promise<any> {
    const { buildDotNetHistogramContinuousColorStopGenerated } = await import('./histogramContinuousColorStop.gb');
    return await buildDotNetHistogramContinuousColorStopGenerated(jsObject);
}

export async function buildJsHistogramContinuousColorStop(dotNetObject: any): Promise<any> {
    const { buildJsHistogramContinuousColorStopGenerated } = await import('./histogramContinuousColorStop.gb');
    return await buildJsHistogramContinuousColorStopGenerated(dotNetObject);
}
