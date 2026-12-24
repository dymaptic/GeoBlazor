import { buildDotNetTimeSeriesInfoGenerated } from './timeSeriesInfo.gb';

export function buildDotNetTimeSeriesInfo(jsObject: any): any {
    return buildDotNetTimeSeriesInfoGenerated(jsObject);
}

export async function buildJsTimeSeriesInfo(dotNetObject: any): Promise<any> {
    const { buildJsTimeSeriesInfoGenerated } = await import('./timeSeriesInfo.gb');
    return await buildJsTimeSeriesInfoGenerated(dotNetObject);
}
