import { buildDotNetFieldFormatGenerated } from './fieldFormat.gb';
import { buildJsFieldFormatGenerated } from './fieldFormat.gb';

export function buildDotNetFieldFormat(jsObject: any): any {
    return buildDotNetFieldFormatGenerated(jsObject);
}

export function buildJsFieldFormat(dotNetObject: any): any {
    return buildJsFieldFormatGenerated(dotNetObject);
}
