import { buildDotNetEllipticArc4Generated } from './ellipticArc4.gb';
import { buildJsEllipticArc4Generated } from './ellipticArc4.gb';

export function buildDotNetEllipticArc4(jsObject: any): any {
    return buildDotNetEllipticArc4Generated(jsObject);
}

export function buildJsEllipticArc4(dotNetObject: any): any {
    return buildJsEllipticArc4Generated(dotNetObject);
}
