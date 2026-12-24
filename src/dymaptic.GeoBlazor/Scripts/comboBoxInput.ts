import { buildDotNetComboBoxInputGenerated } from './comboBoxInput.gb';
import { buildJsComboBoxInputGenerated } from './comboBoxInput.gb';

export function buildJsComboBoxInput(dotNetObject: any): any {
    return buildJsComboBoxInputGenerated(dotNetObject);
}

export function buildDotNetComboBoxInput(jsObject: any): any {
    return buildDotNetComboBoxInputGenerated(jsObject);
}
