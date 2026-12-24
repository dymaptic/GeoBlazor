import { buildDotNetSingleParameterValueLongGenerated } from './singleParameterValueLong.gb';
import { buildJsSingleParameterValueLongGenerated } from './singleParameterValueLong.gb';

export function buildDotNetSingleParameterValueLong(jsObject: any): any {
    return buildDotNetSingleParameterValueLongGenerated(jsObject);
}

export function buildJsSingleParameterValueLong(dotNetObject: any): any {
    return buildJsSingleParameterValueLongGenerated(dotNetObject);
}
