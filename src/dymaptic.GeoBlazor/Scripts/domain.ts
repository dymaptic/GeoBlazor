import CodedValueDomain from '@arcgis/core/layers/support/CodedValueDomain';
import RangeDomain from '@arcgis/core/layers/support/RangeDomain';
import {hasValue, sanitize} from './geoBlazor';
export function buildJsDomain(dotNetObject: any): any {
    if (!hasValue(dotNetObject)) {
        return null;
    }
    
    switch (dotNetObject?.type) {
        case 'coded-value':
            return new CodedValueDomain({
                name: dotNetObject.name ?? undefined,
                codedValues: dotNetObject.codedValues?.map(c => {
                    return {
                        name: c.name,
                        code: c.code
                    };
                }) ?? undefined
            });
        case 'range':
            return new RangeDomain({
                name: dotNetObject.name ?? undefined,
                maxValue: dotNetObject.maxValue ?? undefined,
                minValue: dotNetObject.minValue ?? undefined
            });
        case 'inherited':
            return {
                type: dotNetObject.type,
                name: dotNetObject.name
            };
        default:
            return sanitize(dotNetObject);
    }
}

export function builddotNetObject(jsObject: any): any {
    if (!hasValue(jsObject)) {
        return null;
    }
    
    switch (jsObject.type) {
        case 'coded-value':
            return buildDotNetCodedValueDomain(jsObject);
        case 'inherited':
            return buildDotNetInheritedDomain(jsObject);
        case 'range':
            return buildDotNetRangeDomain(jsObject);
    }
}

function buildDotNetCodedValueDomain(domain) {
    return {
        type: domain.type,
        name: domain.name,
        codedValues: domain.codedValues.map(cv => {
            return {
                name: cv.name,
                code: cv.code
            };
        })
    };
}

function buildDotNetInheritedDomain(domain) {
    return {
        type: domain.type,
        name: domain.name,
    };
}

function buildDotNetRangeDomain(domain) {
    return {
        type: domain.type,
        name: domain.name,
        maxValue: domain.maxValue,
        minValue: domain.minValue
    };
}

export async function buildDotNetDomain(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetDomainGenerated } = await import('./domain.gb');
    return await buildDotNetDomainGenerated(jsObject, layerId, viewId);
}
