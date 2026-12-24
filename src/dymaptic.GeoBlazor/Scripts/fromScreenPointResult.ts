import { buildDotNetFromScreenPointResultGenerated } from './fromScreenPointResult.gb';
import { buildJsFromScreenPointResultGenerated } from './fromScreenPointResult.gb';

export function buildDotNetFromScreenPointResult(jsObject: any): any {
    return buildDotNetFromScreenPointResultGenerated(jsObject);
}

export function buildJsFromScreenPointResult(dotNetObject: any): any {
    return buildJsFromScreenPointResultGenerated(dotNetObject);
}
