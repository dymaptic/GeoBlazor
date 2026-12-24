import { buildJsSymbologyColorRampGenerated } from './symbologyColorRamp.gb';
import { buildDotNetSymbologyColorRampGenerated } from './symbologyColorRamp.gb';

export function buildDotNetSymbologyColorRamp(jsObject: any): any {
    return buildDotNetSymbologyColorRampGenerated(jsObject);
}

export function buildJsSymbologyColorRamp(dotNetObject: any): any {
    return buildJsSymbologyColorRampGenerated(dotNetObject);
}
