import { buildDotNetIdentifiableMixinGenerated } from './identifiableMixin.gb';
import { buildJsIdentifiableMixinGenerated } from './identifiableMixin.gb';

export function buildDotNetIdentifiableMixin(jsObject: any): any {
    return buildDotNetIdentifiableMixinGenerated(jsObject);
}

export function buildJsIdentifiableMixin(dotNetObject: any): any {
    return buildJsIdentifiableMixinGenerated(dotNetObject);
}
