import { buildDotNetVersionGenerated } from './version.gb';
import { buildJsVersionGenerated } from './version.gb';

export function buildDotNetVersion(jsObject: any): any {
    return buildDotNetVersionGenerated(jsObject);
}

export function buildJsVersion(dotNetObject: any): any {
    return buildJsVersionGenerated(dotNetObject);
}
