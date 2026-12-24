import { buildJsOpacitySliderStyleGenerated } from './opacitySliderStyle.gb';
import { buildDotNetOpacitySliderStyleGenerated } from './opacitySliderStyle.gb';

export function buildDotNetOpacitySliderStyle(jsObject: any): any {
    return buildDotNetOpacitySliderStyleGenerated(jsObject);
}

export function buildJsOpacitySliderStyle(dotNetObject: any): any {
    return buildJsOpacitySliderStyleGenerated(dotNetObject);
}
