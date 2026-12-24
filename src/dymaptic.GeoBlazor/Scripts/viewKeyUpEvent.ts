import { buildJsViewKeyUpEventGenerated } from './viewKeyUpEvent.gb';
import { buildDotNetViewKeyUpEventGenerated } from './viewKeyUpEvent.gb';

export function buildDotNetViewKeyUpEvent(jsObject: any): any {
    return buildDotNetViewKeyUpEventGenerated(jsObject);
}

export function buildJsViewKeyUpEvent(dotNetObject: any): any {
    return buildJsViewKeyUpEventGenerated(dotNetObject);
}
