import { buildJsGraphApplyEditsGenerated } from './graphApplyEdits.gb';
import { buildDotNetGraphApplyEditsGenerated } from './graphApplyEdits.gb';

export function buildDotNetGraphApplyEdits(jsObject: any): any {
    return buildDotNetGraphApplyEditsGenerated(jsObject);
}

export function buildJsGraphApplyEdits(dotNetObject: any): any {
    return buildJsGraphApplyEditsGenerated(dotNetObject);
}
