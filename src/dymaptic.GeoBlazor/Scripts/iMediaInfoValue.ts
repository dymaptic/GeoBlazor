import { buildJsIMediaInfoValueGenerated } from './iMediaInfoValue.gb';
import { buildDotNetIMediaInfoValueGenerated } from './iMediaInfoValue.gb';

export function buildDotNetIMediaInfoValue(jsObject: any): any {
    return buildDotNetIMediaInfoValueGenerated(jsObject);
}

export function buildJsIMediaInfoValue(dotNetObject: any): any {
    return buildJsIMediaInfoValueGenerated(dotNetObject);
}
