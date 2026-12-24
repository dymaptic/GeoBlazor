import { buildJsViewMouseWheelEventGenerated } from './viewMouseWheelEvent.gb';
import { buildDotNetViewMouseWheelEventGenerated } from './viewMouseWheelEvent.gb';

export function buildDotNetViewMouseWheelEvent(jsObject: any): any {
    return buildDotNetViewMouseWheelEventGenerated(jsObject);
}

export function buildJsViewMouseWheelEvent(dotNetObject: any): any {
    return buildJsViewMouseWheelEventGenerated(dotNetObject);
}
