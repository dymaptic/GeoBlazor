import { buildDotNetCIMCalloutGenerated } from './cIMCallout.gb';
import { buildJsCIMCalloutGenerated } from './cIMCallout.gb';

export function buildDotNetCIMCallout(jsObject: any): any {
    return buildDotNetCIMCalloutGenerated(jsObject);
}

export function buildJsCIMCallout(dotNetObject: any): any {
    return buildJsCIMCalloutGenerated(dotNetObject);
}
