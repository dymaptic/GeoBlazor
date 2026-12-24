import { buildDotNetDotDensityTitleGenerated } from './dotDensityTitle.gb';
import { buildJsDotDensityTitleGenerated } from './dotDensityTitle.gb';

export function buildJsDotDensityTitle(dotNetObject: any): any {
    return buildJsDotDensityTitleGenerated(dotNetObject);
}     

export function buildDotNetDotDensityTitle(jsObject: any): any {
    return buildDotNetDotDensityTitleGenerated(jsObject);
}
