import { buildDotNetNumberFieldFormatGenerated } from './numberFieldFormat.gb';
import { buildJsNumberFieldFormatGenerated } from './numberFieldFormat.gb';
export function buildJsNumberFieldFormat(dotNetObject: any): any {
    return buildJsNumberFieldFormatGenerated(dotNetObject);
}

export function buildDotNetNumberFieldFormat(jsObject: any): any {
    return buildDotNetNumberFieldFormatGenerated(jsObject);
}
