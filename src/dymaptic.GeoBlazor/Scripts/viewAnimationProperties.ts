import { buildDotNetViewAnimationPropertiesGenerated } from './viewAnimationProperties.gb';
import { buildJsViewAnimationPropertiesGenerated } from './viewAnimationProperties.gb';

export function buildDotNetViewAnimationProperties(jsObject: any): any {
    return buildDotNetViewAnimationPropertiesGenerated(jsObject);
}

export function buildJsViewAnimationProperties(dotNetObject: any): any {
    return buildJsViewAnimationPropertiesGenerated(dotNetObject);
}
