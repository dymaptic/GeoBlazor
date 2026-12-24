import { buildJsFormatGenerated } from './format.gb';
import { buildDotNetFormatGenerated } from './format.gb';

export function buildJsFormat(dotNetObject: any): any {
    return buildJsFormatGenerated(dotNetObject);
}     

export function buildDotNetFormat(jsObject: any): any {
    return buildDotNetFormatGenerated(jsObject);
}
