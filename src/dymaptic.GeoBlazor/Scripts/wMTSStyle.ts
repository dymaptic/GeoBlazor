import { buildDotNetWMTSStyleGenerated } from './wMTSStyle.gb';
import { buildJsWMTSStyleGenerated } from './wMTSStyle.gb';

export function buildJsWMTSStyle(dotNetObject: any): any {
    return buildJsWMTSStyleGenerated(dotNetObject);
}     

export function buildDotNetWMTSStyle(jsObject: any): any {
    return buildDotNetWMTSStyleGenerated(jsObject);
}
