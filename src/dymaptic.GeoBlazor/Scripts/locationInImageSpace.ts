import { buildDotNetLocationInImageSpaceGenerated } from './locationInImageSpace.gb';
import { buildJsLocationInImageSpaceGenerated } from './locationInImageSpace.gb';

export function buildDotNetLocationInImageSpace(jsObject: any): any {
    return buildDotNetLocationInImageSpaceGenerated(jsObject);
}

export function buildJsLocationInImageSpace(dotNetObject: any): any {
    return buildJsLocationInImageSpaceGenerated(dotNetObject);
}
