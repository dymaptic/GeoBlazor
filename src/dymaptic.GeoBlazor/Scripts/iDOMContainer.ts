import { buildDotNetIDOMContainerGenerated } from './iDOMContainer.gb';
import { buildJsIDOMContainerGenerated } from './iDOMContainer.gb';

export function buildDotNetIDOMContainer(jsObject: any): any {
    return buildDotNetIDOMContainerGenerated(jsObject);
}

export function buildJsIDOMContainer(dotNetObject: any): any {
    return buildJsIDOMContainerGenerated(dotNetObject);
}
