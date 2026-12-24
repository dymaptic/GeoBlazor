import { buildJsComboboxItemGenerated } from './comboboxItem.gb';
import { buildDotNetComboboxItemGenerated } from './comboboxItem.gb';

export function buildDotNetComboboxItem(jsObject: any): any {
    return buildDotNetComboboxItemGenerated(jsObject);
}

export function buildJsComboboxItem(dotNetObject: any): any {
    return buildJsComboboxItemGenerated(dotNetObject);
}
