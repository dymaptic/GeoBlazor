import { buildDotNetQueryAssociationsResultGenerated } from './queryAssociationsResult.gb';
import { buildJsQueryAssociationsResultGenerated } from './queryAssociationsResult.gb';

export function buildDotNetQueryAssociationsResult(jsObject: any): any {
    return buildDotNetQueryAssociationsResultGenerated(jsObject);
}

export function buildJsQueryAssociationsResult(dotNetObject: any): any {
    return buildJsQueryAssociationsResultGenerated(dotNetObject);
}
