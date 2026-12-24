import { buildDotNetAttributionItemGenerated } from './attributionItem.gb';
import { buildJsAttributionItemGenerated } from './attributionItem.gb';

export function buildDotNetAttributionItem(jsObject: any): any {
    return buildDotNetAttributionItemGenerated(jsObject);
}

export function buildJsAttributionItem(dotNetObject: any): any {
    return buildJsAttributionItemGenerated(dotNetObject);
}
