import { buildJsRelatedRecordsInfoFieldOrderGenerated } from './relatedRecordsInfoFieldOrder.gb';
import { buildDotNetRelatedRecordsInfoFieldOrderGenerated } from './relatedRecordsInfoFieldOrder.gb';

export function buildDotNetRelatedRecordsInfoFieldOrder(jsObject: any): any {
    return buildDotNetRelatedRecordsInfoFieldOrderGenerated(jsObject);
}

export function buildJsRelatedRecordsInfoFieldOrder(dotNetObject: any): any {
    return buildJsRelatedRecordsInfoFieldOrderGenerated(dotNetObject);
}
