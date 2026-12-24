import { buildDotNetWCSTemporalDomainGenerated } from './wCSTemporalDomain.gb';
import { buildJsWCSTemporalDomainGenerated } from './wCSTemporalDomain.gb';

export function buildDotNetWCSTemporalDomain(jsObject: any): any {
    return buildDotNetWCSTemporalDomainGenerated(jsObject);
}

export function buildJsWCSTemporalDomain(dotNetObject: any): any {
    return buildJsWCSTemporalDomainGenerated(dotNetObject);
}
