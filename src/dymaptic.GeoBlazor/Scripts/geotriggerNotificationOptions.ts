import { buildJsGeotriggerNotificationOptionsGenerated } from './geotriggerNotificationOptions.gb';
import { buildDotNetGeotriggerNotificationOptionsGenerated } from './geotriggerNotificationOptions.gb';

export function buildDotNetGeotriggerNotificationOptions(jsObject: any): any {
    return buildDotNetGeotriggerNotificationOptionsGenerated(jsObject);
}

export function buildJsGeotriggerNotificationOptions(dotNetObject: any): any {
    return buildJsGeotriggerNotificationOptionsGenerated(dotNetObject);
}
