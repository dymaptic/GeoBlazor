import { buildDotNetStretchMultibandTitleGenerated } from './stretchMultibandTitle.gb';
import { buildJsStretchMultibandTitleGenerated } from './stretchMultibandTitle.gb';

export function buildJsStretchMultibandTitle(dotNetObject: any): any {
    return buildJsStretchMultibandTitleGenerated(dotNetObject);
}     

export function buildDotNetStretchMultibandTitle(jsObject: any): any {
    return buildDotNetStretchMultibandTitleGenerated(jsObject);
}
