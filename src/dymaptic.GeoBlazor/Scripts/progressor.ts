import { buildDotNetProgressorGenerated } from './progressor.gb';
import { buildJsProgressorGenerated } from './progressor.gb';

export function buildDotNetProgressor(jsObject: any): any {
    return buildDotNetProgressorGenerated(jsObject);
}

export function buildJsProgressor(dotNetObject: any): any {
    return buildJsProgressorGenerated(dotNetObject);
}
