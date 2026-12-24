import { buildDotNetCIMAnchorPointGenerated } from './cIMAnchorPoint.gb';
import { buildJsCIMAnchorPointGenerated } from './cIMAnchorPoint.gb';

export function buildDotNetCIMAnchorPoint(jsObject: any): any {
    return buildDotNetCIMAnchorPointGenerated(jsObject);
}

export function buildJsCIMAnchorPoint(dotNetObject: any): any {
    return buildJsCIMAnchorPointGenerated(dotNetObject);
}
