import { buildDotNetSuggestionCandidateGenerated } from './suggestionCandidate.gb';
import { buildJsSuggestionCandidateGenerated } from './suggestionCandidate.gb';

export function buildDotNetSuggestionCandidate(jsObject: any): any {
    return buildDotNetSuggestionCandidateGenerated(jsObject);
}

export function buildJsSuggestionCandidate(dotNetObject: any): any {
    return buildJsSuggestionCandidateGenerated(dotNetObject);
}
