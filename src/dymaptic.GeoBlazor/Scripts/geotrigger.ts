import { buildDotNetGeotriggerGenerated } from './geotrigger.gb';
import { buildJsGeotriggerGenerated } from './geotrigger.gb';
export function buildJsGeotrigger(dotNetObject: any): any {
    return buildJsGeotriggerGenerated(dotNetObject);
}     

export function buildDotNetGeotrigger(jsObject: any): any {
    return buildDotNetGeotriggerGenerated(jsObject);
}
