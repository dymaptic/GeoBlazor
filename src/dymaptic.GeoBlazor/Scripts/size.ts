import { buildDotNetSizeGenerated } from './size.gb';
import { buildJsSizeGenerated } from './size.gb';

export function buildDotNetSize(jsObject: any): any {
    return buildDotNetSizeGenerated(jsObject);
}

export function buildJsSize(dotNetObject: any): any {
    return buildJsSizeGenerated(dotNetObject);
}
