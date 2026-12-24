import { buildJsSizeSliderStyleGenerated } from './sizeSliderStyle.gb';
import { buildDotNetSizeSliderStyleGenerated } from './sizeSliderStyle.gb';

export function buildDotNetSizeSliderStyle(jsObject: any): any {
    return buildDotNetSizeSliderStyleGenerated(jsObject);
}

export function buildJsSizeSliderStyle(dotNetObject: any): any {
    return buildJsSizeSliderStyleGenerated(dotNetObject);
}
