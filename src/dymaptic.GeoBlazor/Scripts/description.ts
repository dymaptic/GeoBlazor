import { buildDotNetDescriptionGenerated } from './description.gb';
import { buildJsDescriptionGenerated } from './description.gb';

export function buildDotNetDescription(jsObject: any): any {
    return buildDotNetDescriptionGenerated(jsObject);
}

export function buildJsDescription(dotNetObject: any): any {
    return buildJsDescriptionGenerated(dotNetObject);
}
