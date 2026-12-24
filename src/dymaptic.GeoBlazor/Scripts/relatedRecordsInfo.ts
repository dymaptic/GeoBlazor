import { buildDotNetRelatedRecordsInfoGenerated } from './relatedRecordsInfo.gb';
import { buildJsRelatedRecordsInfoGenerated } from './relatedRecordsInfo.gb';

export function buildDotNetRelatedRecordsInfo(jsObject: any): any {
    return buildDotNetRelatedRecordsInfoGenerated(jsObject);
}

export function buildJsRelatedRecordsInfo(dotNetObject: any): any {
    return buildJsRelatedRecordsInfoGenerated(dotNetObject);
}
