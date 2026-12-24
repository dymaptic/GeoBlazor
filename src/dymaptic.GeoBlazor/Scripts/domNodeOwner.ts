import { buildJsDomNodeOwnerGenerated } from './domNodeOwner.gb';
import { buildDotNetDomNodeOwnerGenerated } from './domNodeOwner.gb';

export function buildDotNetDomNodeOwner(jsObject: any): any {
    return buildDotNetDomNodeOwnerGenerated(jsObject);
}

export function buildJsDomNodeOwner(dotNetObject: any): any {
    return buildJsDomNodeOwnerGenerated(dotNetObject);
}
