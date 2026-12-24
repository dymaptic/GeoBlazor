import { buildDotNetDateTimeFieldFormatGenerated } from './dateTimeFieldFormat.gb';
import { buildJsDateTimeFieldFormatGenerated } from './dateTimeFieldFormat.gb';
export function buildJsDateTimeFieldFormat(dotNetObject: any): any {
    return buildJsDateTimeFieldFormatGenerated(dotNetObject);
}

export function buildDotNetDateTimeFieldFormat(jsObject: any): any {
    return buildDotNetDateTimeFieldFormatGenerated(jsObject);
}
