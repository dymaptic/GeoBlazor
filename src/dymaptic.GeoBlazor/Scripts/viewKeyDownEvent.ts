import { buildJsViewKeyDownEventGenerated } from './viewKeyDownEvent.gb';
import { buildDotNetViewKeyDownEventGenerated } from './viewKeyDownEvent.gb';

export function buildDotNetViewKeyDownEvent(jsObject: any): any {
    return buildDotNetViewKeyDownEventGenerated(jsObject);
}

export function buildJsViewKeyDownEvent(dotNetObject: any): any {
    return buildJsViewKeyDownEventGenerated(dotNetObject);
}
