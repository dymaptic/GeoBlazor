import { buildDotNetDivideGroupedObjectsEditGenerated } from './divideGroupedObjectsEdit.gb';
import { buildJsDivideGroupedObjectsEditGenerated } from './divideGroupedObjectsEdit.gb';

export function buildDotNetDivideGroupedObjectsEdit(jsObject: any): any {
    return buildDotNetDivideGroupedObjectsEditGenerated(jsObject);
}

export function buildJsDivideGroupedObjectsEdit(dotNetObject: any): any {
    return buildJsDivideGroupedObjectsEditGenerated(dotNetObject);
}
