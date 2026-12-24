import { buildDotNetViewPaddingGenerated } from './viewPadding.gb';
import { buildJsViewPaddingGenerated } from './viewPadding.gb';

export function buildJsViewPadding(dotNetObject: any): any {
    return buildJsViewPaddingGenerated(dotNetObject);
}     

export function buildDotNetViewPadding(jsObject: any): any {
    return buildDotNetViewPaddingGenerated(jsObject);
}
