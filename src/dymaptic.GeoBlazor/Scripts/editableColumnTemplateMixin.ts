import { buildDotNetEditableColumnTemplateMixinGenerated } from './editableColumnTemplateMixin.gb';
import { buildJsEditableColumnTemplateMixinGenerated } from './editableColumnTemplateMixin.gb';

export function buildDotNetEditableColumnTemplateMixin(jsObject: any): any {
    return buildDotNetEditableColumnTemplateMixinGenerated(jsObject);
}

export function buildJsEditableColumnTemplateMixin(dotNetObject: any): any {
    return buildJsEditableColumnTemplateMixinGenerated(dotNetObject);
}
