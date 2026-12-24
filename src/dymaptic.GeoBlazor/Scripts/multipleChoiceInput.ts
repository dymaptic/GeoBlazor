import { buildJsMultipleChoiceInputGenerated } from './multipleChoiceInput.gb';
import { buildDotNetMultipleChoiceInputGenerated } from './multipleChoiceInput.gb';

export function buildDotNetMultipleChoiceInput(jsObject: any): any {
    return buildDotNetMultipleChoiceInputGenerated(jsObject);
}

export function buildJsMultipleChoiceInput(dotNetObject: any): any {
    return buildJsMultipleChoiceInputGenerated(dotNetObject);
}
