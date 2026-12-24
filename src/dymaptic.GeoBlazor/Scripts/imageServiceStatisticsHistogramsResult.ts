import { buildDotNetImageServiceStatisticsHistogramsResultGenerated } from './imageServiceStatisticsHistogramsResult.gb';
import { buildJsImageServiceStatisticsHistogramsResultGenerated } from './imageServiceStatisticsHistogramsResult.gb';

export function buildDotNetImageServiceStatisticsHistogramsResult(jsObject: any, viewId: string | null): any {
    return buildDotNetImageServiceStatisticsHistogramsResultGenerated(jsObject, viewId);
}

export function buildJsImageServiceStatisticsHistogramsResult(dotNetObject: any, viewId: string | null): any {
    return buildJsImageServiceStatisticsHistogramsResultGenerated(dotNetObject, viewId);
}
