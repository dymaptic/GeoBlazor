import { buildDotNetWhenNodeGenerated } from './whenNode.gb';
import { buildJsWhenNodeGenerated } from './whenNode.gb';

export function buildDotNetWhenNode(jsObject: any): any {
    return buildDotNetWhenNodeGenerated(jsObject);
}

export function buildJsWhenNode(dotNetObject: any): any {
    return buildJsWhenNodeGenerated(dotNetObject);
}
