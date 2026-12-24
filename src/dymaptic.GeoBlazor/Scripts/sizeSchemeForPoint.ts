import { buildJsSizeSchemeForPointGenerated } from './sizeSchemeForPoint.gb';
import { buildDotNetSizeSchemeForPointGenerated } from './sizeSchemeForPoint.gb';
export function buildJsSizeSchemeForPoint(dotNetObject: any): any {
    return buildJsSizeSchemeForPointGenerated(dotNetObject);
}     

export function buildDotNetSizeSchemeForPoint(jsObject: any): any {
    return buildDotNetSizeSchemeForPointGenerated(jsObject);
}
