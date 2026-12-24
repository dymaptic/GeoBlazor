import { buildJsExecuteManyResultGenerated } from './executeManyResult.gb';
import { buildDotNetExecuteManyResultGenerated } from './executeManyResult.gb';

export function buildDotNetExecuteManyResult(jsObject: any): any {
    return buildDotNetExecuteManyResultGenerated(jsObject);
}

export function buildJsExecuteManyResult(dotNetObject: any): any {
    return buildJsExecuteManyResultGenerated(dotNetObject);
}
