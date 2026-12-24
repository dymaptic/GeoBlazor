import { buildDotNetIFieldFormatUnionGenerated } from './iFieldFormatUnion.gb';
import { buildJsIFieldFormatUnionGenerated } from './iFieldFormatUnion.gb';

export function buildDotNetIFieldFormatUnion(jsObject: any): any {
    return buildDotNetIFieldFormatUnionGenerated(jsObject);
}

export function buildJsIFieldFormatUnion(dotNetObject: any): any {
    return buildJsIFieldFormatUnionGenerated(dotNetObject);
}
