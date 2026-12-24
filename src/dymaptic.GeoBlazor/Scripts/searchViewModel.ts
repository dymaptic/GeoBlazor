import SearchViewModelGenerated from './searchViewModel.gb';
import type SearchViewModel from '@arcgis/core/widgets/Search/SearchViewModel';
export async function buildJsSearchViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSearchViewModelGenerated } = await import('./searchViewModel.gb');
    
    const jsViewModel = await buildJsSearchViewModelGenerated(dotNetObject, layerId, viewId);

    // The generated builder already assigns both arms of `includeDefaultSources` (the boolean and the
    // `SourcesHandler` function). A hand-written override used to sit here behind
    // `hasIncludeDefaultSourcesFunction`, a flag that did not exist before the boolean arm was generated, so the
    // branch was inert; it also called `OnJsIncludeDefaultSearchSource`, which is not a method on
    // SearchViewModel. The generated rename made the guard true, so the dead branch would have run and
    // thrown. Removed rather than repaired: the generated path is the one that works.

    return jsViewModel;
}

export async function buildDotNetSearchViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetSearchViewModelGenerated} = await import('./searchViewModel.gb');
    const dnViewModel = await buildDotNetSearchViewModelGenerated(jsObject, layerId, viewId);

    // The generated builder copies `includeDefaultSources` back now that the generator no longer suppresses it.
    // The hand-written guard that used to sit here tested `jsObject.includeDefaultSources instanceof Boolean`,
    // which is false for the primitive booleans the generated writers assign, so it never ran.

    return dnViewModel;
}

export default class SearchViewModelWrapper extends SearchViewModelGenerated {

    constructor(component: SearchViewModel) {
        super(component);
    }
    
}
