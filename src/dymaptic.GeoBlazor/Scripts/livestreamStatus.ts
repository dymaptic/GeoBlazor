import { buildDotNetLivestreamStatusGenerated } from './livestreamStatus.gb';
import { buildJsLivestreamStatusGenerated } from './livestreamStatus.gb';

export function buildDotNetLivestreamStatus(jsObject: any): any {
    return buildDotNetLivestreamStatusGenerated(jsObject);
}

export function buildJsLivestreamStatus(dotNetObject: any): any {
    return buildJsLivestreamStatusGenerated(dotNetObject);
}
