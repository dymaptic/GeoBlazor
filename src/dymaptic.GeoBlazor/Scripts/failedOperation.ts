import { buildDotNetFailedOperationGenerated } from './failedOperation.gb';
import { buildJsFailedOperationGenerated } from './failedOperation.gb';

export function buildDotNetFailedOperation(jsObject: any): any {
    return buildDotNetFailedOperationGenerated(jsObject);
}

export function buildJsFailedOperation(dotNetObject: any): any {
    return buildJsFailedOperationGenerated(dotNetObject);
}
