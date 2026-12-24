import { buildDotNetDotDensitySchemeGenerated } from './dotDensityScheme.gb';
import { buildJsDotDensitySchemeGenerated } from './dotDensityScheme.gb';

export function buildDotNetDotDensityScheme(jsObject: any): any {
    return buildDotNetDotDensitySchemeGenerated(jsObject);
}

export function buildJsDotDensityScheme(dotNetObject: any): any {
    return buildJsDotDensitySchemeGenerated(dotNetObject);
}
