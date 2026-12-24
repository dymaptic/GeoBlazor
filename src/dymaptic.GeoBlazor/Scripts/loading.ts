import { buildDotNetLoadingGenerated } from './loading.gb';
import { buildJsLoadingGenerated } from './loading.gb';

export function buildDotNetLoading(jsObject: any): any {
    return buildDotNetLoadingGenerated(jsObject);
}

export function buildJsLoading(dotNetObject: any): any {
    return buildJsLoadingGenerated(dotNetObject);
}
