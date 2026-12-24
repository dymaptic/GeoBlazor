import { buildDotNetDOMContainerAriaGenerated } from './dOMContainerAria.gb';
import { buildJsDOMContainerAriaGenerated } from './dOMContainerAria.gb';

export function buildDotNetDOMContainerAria(jsObject: any): any {
    return buildDotNetDOMContainerAriaGenerated(jsObject);
}

export function buildJsDOMContainerAria(dotNetObject: any): any {
    return buildJsDOMContainerAriaGenerated(dotNetObject);
}
