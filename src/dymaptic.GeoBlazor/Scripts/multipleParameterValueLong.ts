import { buildDotNetMultipleParameterValueLongGenerated } from './multipleParameterValueLong.gb';
import { buildJsMultipleParameterValueLongGenerated } from './multipleParameterValueLong.gb';

export function buildDotNetMultipleParameterValueLong(jsObject: any): any {
    return buildDotNetMultipleParameterValueLongGenerated(jsObject);
}

export function buildJsMultipleParameterValueLong(dotNetObject: any): any {
    return buildJsMultipleParameterValueLongGenerated(dotNetObject);
}
