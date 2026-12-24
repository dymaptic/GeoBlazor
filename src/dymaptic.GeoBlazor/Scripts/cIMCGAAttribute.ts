import { buildJsCIMCGAAttributeGenerated } from './cIMCGAAttribute.gb';
import { buildDotNetCIMCGAAttributeGenerated } from './cIMCGAAttribute.gb';

export function buildDotNetCIMCGAAttribute(jsObject: any): any {
    return buildDotNetCIMCGAAttributeGenerated(jsObject);
}

export function buildJsCIMCGAAttribute(dotNetObject: any): any {
    return buildJsCIMCGAAttributeGenerated(dotNetObject);
}
