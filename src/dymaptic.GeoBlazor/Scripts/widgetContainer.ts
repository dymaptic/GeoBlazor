import { buildJsWidgetContainerGenerated } from './widgetContainer.gb';
import { buildDotNetWidgetContainerGenerated } from './widgetContainer.gb';

export function buildDotNetWidgetContainer(jsObject: any): any {
    return buildDotNetWidgetContainerGenerated(jsObject);
}

export function buildJsWidgetContainer(dotNetObject: any): any {
    return buildJsWidgetContainerGenerated(dotNetObject);
}
