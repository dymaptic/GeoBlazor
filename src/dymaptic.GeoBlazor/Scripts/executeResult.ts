import { buildJsExecuteResultGenerated } from './executeResult.gb';
import { buildDotNetExecuteResultGenerated } from './executeResult.gb';

export function buildDotNetExecuteResult(jsObject: any): any {
    return buildDotNetExecuteResultGenerated(jsObject);
}

export function buildJsExecuteResult(dotNetObject: any): any {
    return buildJsExecuteResultGenerated(dotNetObject);
}
