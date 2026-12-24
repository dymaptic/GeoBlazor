import { buildDotNetWidgetPropertiesGenerated } from './widgetProperties.gb';
import { buildJsWidgetPropertiesGenerated } from './widgetProperties.gb';

export function buildDotNetWidgetProperties(jsObject: any): any {
    return buildDotNetWidgetPropertiesGenerated(jsObject);
}

export function buildJsWidgetProperties(dotNetObject: any): any {
    return buildJsWidgetPropertiesGenerated(dotNetObject);
}
