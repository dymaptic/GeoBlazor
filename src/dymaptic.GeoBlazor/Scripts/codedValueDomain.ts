// override generated code in this file
import CodedValueDomainGenerated from './codedValueDomain.gb';
import type CodedValueDomain from '@arcgis/core/layers/support/CodedValueDomain';

export default class CodedValueDomainWrapper extends CodedValueDomainGenerated {

    constructor(component: CodedValueDomain) {
        super(component);
    }
    
}

export async function buildDotNetCodedValueDomain(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCodedValueDomainGenerated } = await import('./codedValueDomain.gb');
    return await buildDotNetCodedValueDomainGenerated(jsObject, layerId, viewId);

}

export async function buildJsCodedValueDomain(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCodedValueDomainGenerated } = await import('./codedValueDomain.gb');
    return await buildJsCodedValueDomainGenerated(dotNetObject, layerId, viewId);

}
