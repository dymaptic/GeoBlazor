import { buildDotNetSimpleCaseNodeGenerated } from './simpleCaseNode.gb';
import { buildJsSimpleCaseNodeGenerated } from './simpleCaseNode.gb';

export function buildDotNetSimpleCaseNode(jsObject: any): any {
    return buildDotNetSimpleCaseNodeGenerated(jsObject);
}

export function buildJsSimpleCaseNode(dotNetObject: any): any {
    return buildJsSimpleCaseNodeGenerated(dotNetObject);
}
