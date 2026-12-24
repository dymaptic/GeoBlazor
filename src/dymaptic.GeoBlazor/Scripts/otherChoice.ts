import { buildDotNetOtherChoiceGenerated } from './otherChoice.gb';
import { buildJsOtherChoiceGenerated } from './otherChoice.gb';

export function buildDotNetOtherChoice(jsObject: any): any {
    return buildDotNetOtherChoiceGenerated(jsObject);
}

export function buildJsOtherChoice(dotNetObject: any): any {
    return buildJsOtherChoiceGenerated(dotNetObject);
}
