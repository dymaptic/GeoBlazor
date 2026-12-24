import { buildJsServiceDescriptionGenerated } from './serviceDescription.gb';
import { buildDotNetServiceDescriptionGenerated } from './serviceDescription.gb';

export function buildDotNetServiceDescription(jsObject: any): any {
    return buildDotNetServiceDescriptionGenerated(jsObject);
}

export function buildJsServiceDescription(dotNetObject: any): any {
    return buildJsServiceDescriptionGenerated(dotNetObject);
}
