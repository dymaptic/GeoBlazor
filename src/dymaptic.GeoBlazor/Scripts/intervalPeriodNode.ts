import { buildDotNetIntervalPeriodNodeGenerated } from './intervalPeriodNode.gb';
import { buildJsIntervalPeriodNodeGenerated } from './intervalPeriodNode.gb';

export function buildDotNetIntervalPeriodNode(jsObject: any): any {
    return buildDotNetIntervalPeriodNodeGenerated(jsObject);
}

export function buildJsIntervalPeriodNode(dotNetObject: any): any {
    return buildJsIntervalPeriodNodeGenerated(dotNetObject);
}
