import { buildJsCIMTextMarginGenerated } from './cIMTextMargin.gb';
import { buildDotNetCIMTextMarginGenerated } from './cIMTextMargin.gb';

export function buildDotNetCIMTextMargin(jsObject: any): any {
    return buildDotNetCIMTextMarginGenerated(jsObject);
}

export function buildJsCIMTextMargin(dotNetObject: any): any {
    return buildJsCIMTextMarginGenerated(dotNetObject);
}
