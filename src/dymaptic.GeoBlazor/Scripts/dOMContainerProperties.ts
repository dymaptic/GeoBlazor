import { buildDotNetDOMContainerPropertiesGenerated } from './dOMContainerProperties.gb';
import { buildJsDOMContainerPropertiesGenerated } from './dOMContainerProperties.gb';

export function buildDotNetDOMContainerProperties(jsObject: any): any {
    return buildDotNetDOMContainerPropertiesGenerated(jsObject);
}

export function buildJsDOMContainerProperties(dotNetObject: any): any {
    return buildJsDOMContainerPropertiesGenerated(dotNetObject);
}
