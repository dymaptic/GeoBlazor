import { buildJsInheritedDomainGenerated } from './inheritedDomain.gb';
import { buildDotNetInheritedDomainGenerated } from './inheritedDomain.gb';

export function buildDotNetInheritedDomain(jsObject: any): any {
    return buildDotNetInheritedDomainGenerated(jsObject);

}

export function buildJsInheritedDomain(dotNetObject: any): any {
    return buildJsInheritedDomainGenerated(dotNetObject);

}
