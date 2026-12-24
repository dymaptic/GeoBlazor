import { buildDotNetIDataSeriesInfoGenerated } from './iDataSeriesInfo.gb';

export function buildDotNetIDataSeriesInfo(jsObject: any): any {
    return buildDotNetIDataSeriesInfoGenerated(jsObject);
}

export async function buildJsIDataSeriesInfo(dotNetObject: any): Promise<any> {
    const { buildJsIDataSeriesInfoGenerated } = await import('./iDataSeriesInfo.gb');
    return await buildJsIDataSeriesInfoGenerated(dotNetObject);
}
