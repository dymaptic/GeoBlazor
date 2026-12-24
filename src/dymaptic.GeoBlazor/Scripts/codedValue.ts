import { buildJsCodedValueGenerated } from './codedValue.gb';
import { buildDotNetCodedValueGenerated } from './codedValue.gb';

export function buildDotNetCodedValue(jsObject: any): any {
    return buildDotNetCodedValueGenerated(jsObject);
}

export function buildJsCodedValue(dotNetObject: any): any {
    return buildJsCodedValueGenerated(dotNetObject);
}
