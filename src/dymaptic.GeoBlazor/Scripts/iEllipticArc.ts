import { buildDotNetIEllipticArcGenerated } from './iEllipticArc.gb';
import { buildJsIEllipticArcGenerated } from './iEllipticArc.gb';

export function buildDotNetIEllipticArc(jsObject: any): any {
    return buildDotNetIEllipticArcGenerated(jsObject);
}

export function buildJsIEllipticArc(dotNetObject: any): any {
    return buildJsIEllipticArcGenerated(dotNetObject);
}
