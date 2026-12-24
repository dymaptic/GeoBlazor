import { buildDotNetDisplayFilterGenerated } from './displayFilter.gb';
import { buildJsDisplayFilterGenerated } from './displayFilter.gb';

export function buildJsDisplayFilter(dotNetObject: any): any {
    return buildJsDisplayFilterGenerated(dotNetObject);
}     

export function buildDotNetDisplayFilter(jsObject: any): any {
    return buildDotNetDisplayFilterGenerated(jsObject);
}
