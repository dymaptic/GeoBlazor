import { buildDotNetStopsByCountGenerated } from './stopsByCount.gb';

export function buildDotNetStopsByCount(jsObject: any): any {
    return buildDotNetStopsByCountGenerated(jsObject);
}

export async function buildJsStopsByCount(dotNetObject: any): Promise<any> {
    const { buildJsStopsByCountGenerated } = await import('./stopsByCount.gb');
    return await buildJsStopsByCountGenerated(dotNetObject);
}
