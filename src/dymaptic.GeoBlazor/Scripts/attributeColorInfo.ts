import { buildDotNetAttributeColorInfoGenerated } from './attributeColorInfo.gb';
import { buildJsAttributeColorInfoGenerated } from './attributeColorInfo.gb';

export function buildJsAttributeColorInfo(dotNetObject: any): any {
    return buildJsAttributeColorInfoGenerated(dotNetObject);
}     

export function buildDotNetAttributeColorInfo(jsObject: any): any {
    return buildDotNetAttributeColorInfoGenerated(jsObject);
}
