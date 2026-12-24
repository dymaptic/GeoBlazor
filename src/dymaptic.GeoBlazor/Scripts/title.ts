import { buildDotNetTitleGenerated } from './title.gb';
import { buildJsTitleGenerated } from './title.gb';

export function buildDotNetTitle(jsObject: any): any {
    return buildDotNetTitleGenerated(jsObject);
}

export function buildJsTitle(dotNetObject: any): any {
    return buildJsTitleGenerated(dotNetObject);
}
