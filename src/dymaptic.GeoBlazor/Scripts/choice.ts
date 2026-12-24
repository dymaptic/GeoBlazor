import { buildDotNetChoiceGenerated } from './choice.gb';
import { buildJsChoiceGenerated } from './choice.gb';

export function buildDotNetChoice(jsObject: any): any {
    return buildDotNetChoiceGenerated(jsObject);
}

export function buildJsChoice(dotNetObject: any): any {
    return buildJsChoiceGenerated(dotNetObject);
}
