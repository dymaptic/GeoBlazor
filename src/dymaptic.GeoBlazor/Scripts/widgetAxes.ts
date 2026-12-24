import { buildDotNetWidgetAxesGenerated } from './widgetAxes.gb';
import { buildJsWidgetAxesGenerated } from './widgetAxes.gb';

export function buildDotNetWidgetAxes(jsObject: any): any {
    return buildDotNetWidgetAxesGenerated(jsObject);
}

export function buildJsWidgetAxes(dotNetObject: any): any {
    return buildJsWidgetAxesGenerated(dotNetObject);
}
