import { buildDotNetIntervalQualifierNodeGenerated } from './intervalQualifierNode.gb';
import { buildJsIntervalQualifierNodeGenerated } from './intervalQualifierNode.gb';

export function buildDotNetIntervalQualifierNode(jsObject: any): any {
    return buildDotNetIntervalQualifierNodeGenerated(jsObject);
}

export function buildJsIntervalQualifierNode(dotNetObject: any): any {
    return buildJsIntervalQualifierNodeGenerated(dotNetObject);
}
