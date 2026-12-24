import { buildDotNetColorSliderViewModelPropertiesGenerated } from './colorSliderViewModelProperties.gb';
import { buildJsColorSliderViewModelPropertiesGenerated } from './colorSliderViewModelProperties.gb';

export function buildDotNetColorSliderViewModelProperties(jsObject: any): any {
    return buildDotNetColorSliderViewModelPropertiesGenerated(jsObject);
}

export function buildJsColorSliderViewModelProperties(dotNetObject: any): any {
    return buildJsColorSliderViewModelPropertiesGenerated(dotNetObject);
}
