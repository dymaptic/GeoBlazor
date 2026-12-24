import { buildDotNetOutStatisticTypesGenerated } from './outStatisticTypes.gb';
import { buildJsOutStatisticTypesGenerated } from './outStatisticTypes.gb';

export function buildDotNetOutStatisticTypes(jsObject: any): any {
    return buildDotNetOutStatisticTypesGenerated(jsObject);
}

export function buildJsOutStatisticTypes(dotNetObject: any): any {
    return buildJsOutStatisticTypesGenerated(dotNetObject);
}
