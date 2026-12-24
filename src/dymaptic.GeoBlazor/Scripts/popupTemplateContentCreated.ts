import { buildDotNetPopupTemplateContentCreatedGenerated } from './popupTemplateContentCreated.gb';
import { buildJsPopupTemplateContentCreatedGenerated } from './popupTemplateContentCreated.gb';

export function buildDotNetPopupTemplateContentCreated(jsObject: any): any {
    return buildDotNetPopupTemplateContentCreatedGenerated(jsObject);
}

export function buildJsPopupTemplateContentCreated(dotNetObject: any): any {
    return buildJsPopupTemplateContentCreatedGenerated(dotNetObject);
}
