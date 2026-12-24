import { buildDotNetDotDensityAttributeGenerated } from './dotDensityAttribute.gb';
import { buildJsDotDensityAttributeGenerated } from './dotDensityAttribute.gb';

export function buildDotNetDotDensityAttribute(jsObject: any): any {
    return buildDotNetDotDensityAttributeGenerated(jsObject);
}

export function buildJsDotDensityAttribute(dotNetObject: any): any {
    return buildJsDotDensityAttributeGenerated(dotNetObject);
}
