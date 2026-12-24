import { buildDotNetCombineGroupedObjectsEditGenerated } from './combineGroupedObjectsEdit.gb';
import { buildJsCombineGroupedObjectsEditGenerated } from './combineGroupedObjectsEdit.gb';

export function buildDotNetCombineGroupedObjectsEdit(jsObject: any): any {
    return buildDotNetCombineGroupedObjectsEditGenerated(jsObject);
}

export function buildJsCombineGroupedObjectsEdit(dotNetObject: any): any {
    return buildJsCombineGroupedObjectsEditGenerated(dotNetObject);
}
