import { buildDotNetSlidePropertiesGenerated } from './slideProperties.gb';
import { buildJsSlidePropertiesGenerated } from './slideProperties.gb';

export function buildDotNetSlideProperties(jsObject: any): any {
    return buildDotNetSlidePropertiesGenerated(jsObject);
}

export function buildJsSlideProperties(dotNetObject: any): any {
    return buildJsSlidePropertiesGenerated(dotNetObject);
}
