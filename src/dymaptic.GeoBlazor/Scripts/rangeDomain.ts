import { buildJsRangeDomainGenerated } from './rangeDomain.gb';
import { buildDotNetRangeDomainGenerated } from './rangeDomain.gb';

export function buildDotNetRangeDomain(jsObject: any): any {
    return buildDotNetRangeDomainGenerated(jsObject);

}

export function buildJsRangeDomain(dotNetObject: any): any {
    return buildJsRangeDomainGenerated(dotNetObject);

}
