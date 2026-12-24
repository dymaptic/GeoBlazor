import { buildDotNetSearchedCaseNodeGenerated } from './searchedCaseNode.gb';
import { buildJsSearchedCaseNodeGenerated } from './searchedCaseNode.gb';

export function buildDotNetSearchedCaseNode(jsObject: any): any {
    return buildDotNetSearchedCaseNodeGenerated(jsObject);
}

export function buildJsSearchedCaseNode(dotNetObject: any): any {
    return buildJsSearchedCaseNodeGenerated(dotNetObject);
}
