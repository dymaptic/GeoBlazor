import { buildJsBarcodeScannerInputGenerated } from './barcodeScannerInput.gb';
import { buildDotNetBarcodeScannerInputGenerated } from './barcodeScannerInput.gb';

export function buildDotNetBarcodeScannerInput(jsObject: any): any {
    return buildDotNetBarcodeScannerInputGenerated(jsObject);
}

export function buildJsBarcodeScannerInput(dotNetObject: any): any {
    return buildJsBarcodeScannerInputGenerated(dotNetObject);
}
