import { buildJsAudioInputGenerated } from './audioInput.gb';
import { buildDotNetAudioInputGenerated } from './audioInput.gb';

export function buildDotNetAudioInput(jsObject: any): any {
    return buildDotNetAudioInputGenerated(jsObject);
}

export function buildJsAudioInput(dotNetObject: any): any {
    return buildJsAudioInputGenerated(dotNetObject);
}
