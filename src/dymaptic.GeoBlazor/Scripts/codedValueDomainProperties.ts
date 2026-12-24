import { buildDotNetCodedValueDomainPropertiesGenerated } from './codedValueDomainProperties.gb';
import { buildJsCodedValueDomainPropertiesGenerated } from './codedValueDomainProperties.gb';

export function buildDotNetCodedValueDomainProperties(jsObject: any): any {
    return buildDotNetCodedValueDomainPropertiesGenerated(jsObject);
}

export function buildJsCodedValueDomainProperties(dotNetObject: any): any {
    return buildJsCodedValueDomainPropertiesGenerated(dotNetObject);
}
