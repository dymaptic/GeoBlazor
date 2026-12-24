import { buildDotNetValidBindParameterTypeGenerated } from './validBindParameterType.gb';
import { buildJsValidBindParameterTypeGenerated } from './validBindParameterType.gb';

export function buildDotNetValidBindParameterType(jsObject: any): any {
    return buildDotNetValidBindParameterTypeGenerated(jsObject);
}

export function buildJsValidBindParameterType(dotNetObject: any): any {
    return buildJsValidBindParameterTypeGenerated(dotNetObject);
}
