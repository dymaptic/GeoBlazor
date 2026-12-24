import { buildDotNetBackgroundGenerated } from './background.gb';
import { buildJsBackgroundGenerated } from './background.gb';
export function buildJsBackground(dotNetObject: any): any {
    return buildJsBackgroundGenerated(dotNetObject);
}     

export function buildDotNetBackground(jsObject: any): any {
    return buildDotNetBackgroundGenerated(jsObject);
}
