import { buildDotNetTimeStampNodeGenerated } from './timeStampNode.gb';
import { buildJsTimeStampNodeGenerated } from './timeStampNode.gb';

export function buildDotNetTimeStampNode(jsObject: any): any {
    return buildDotNetTimeStampNodeGenerated(jsObject);
}

export function buildJsTimeStampNode(dotNetObject: any): any {
    return buildJsTimeStampNodeGenerated(dotNetObject);
}
