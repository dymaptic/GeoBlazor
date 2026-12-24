import { buildJsCIMClippingPathGenerated } from './cIMClippingPath.gb';
import { buildDotNetCIMClippingPathGenerated } from './cIMClippingPath.gb';

export function buildDotNetCIMClippingPath(jsObject: any): any {
    return buildDotNetCIMClippingPathGenerated(jsObject);
}

export function buildJsCIMClippingPath(dotNetObject: any): any {
    return buildJsCIMClippingPathGenerated(dotNetObject);
}
