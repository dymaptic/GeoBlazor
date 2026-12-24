import { buildJsNamedScaleRangeGenerated } from './namedScaleRange.gb';
import { buildDotNetNamedScaleRangeGenerated } from './namedScaleRange.gb';

export function buildDotNetNamedScaleRange(jsObject: any): any {
    return buildDotNetNamedScaleRangeGenerated(jsObject);
}

export function buildJsNamedScaleRange(dotNetObject: any): any {
    return buildJsNamedScaleRangeGenerated(dotNetObject);
}
