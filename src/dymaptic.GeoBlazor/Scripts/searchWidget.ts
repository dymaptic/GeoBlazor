import type { ArcgisSearch } from '@arcgis/map-components/dist/components/arcgis-search';
import SearchWidgetGenerated from './searchWidget.gb';
import {buildJsGeometry} from './geometry';
import {buildEncodedJson, hasValue} from './geoBlazor';
export default class SearchWidgetWrapper extends SearchWidgetGenerated {

    constructor(search: ArcgisSearch) {
        super(search);
    }

    async getActiveSource() {
        const jsSource = this.widget.activeSource;
        const {buildDotNetSearchSource} = await import('./searchSource');
        const dnSource = await buildDotNetSearchSource(jsSource, this.viewId);
        const encodedJson = buildEncodedJson(dnSource);
        return encodedJson;
    }

    getActiveMenu() {
        return this.widget.activeMenu;
    }

    getActiveSourceIndex(): number {
        return this.widget.activeSourceIndex;
    }

    async getAllSources() {
        const jsSources = this.widget.allSources;
        const dotNetSources: any[] = [];
        const {buildDotNetSearchSource} = await import('./searchSource');
        for (const jsSource of jsSources) {
            dotNetSources.push(await buildDotNetSearchSource(jsSource, this.viewId));
        }

        const encodedJson = buildEncodedJson(dotNetSources);
        return encodedJson;
    }

    async getDefaultSources() {
        const jsSources = this.widget.defaultSources;
        const dotNetSources: any[] = [];
        const {buildDotNetSearchSource} = await import('./searchSource');
        for (const jsSource of jsSources) {
            dotNetSources.push(await buildDotNetSearchSource(jsSource, this.viewId));
        }

        return dotNetSources;
    }

    async getResultGraphic() {
        const {buildDotNetGraphic} = await import('./graphic');
        return buildDotNetGraphic(this.widget.resultGraphic!, null, this.viewId);
    }

    async getResults() {
        const jsResults = this.widget.results;
        const dnResults: any[] = [];
        const {buildDotNetSearchResult} = await import('./searchResult');
        const {buildDotNetSearchSource} = await import('./searchSource');
        for (const jsResult of jsResults!) {
            const searchResults: any[] = [];
            for (const jsSearchResult of jsResult.results!) {
                searchResults.push(buildDotNetSearchResult(jsSearchResult, this.layerId, this.viewId));
            }
            const dnResult = {
                results: searchResults,
                source: await buildDotNetSearchSource(jsResult.source, this.viewId),
                sourceIndex: jsResult.sourceIndex
            };
            dnResults.push(dnResult);
        }

        const encodedJson = buildEncodedJson(dnResults);
        return encodedJson;
    }

    async getSelectedResult() {
        const {buildDotNetSearchResult} = await import('./searchResult');
        const dnResponse = buildDotNetSearchResult(this.widget.selectedResult, this.layerId, this.viewId);
        const encodedJson = buildEncodedJson(dnResponse);
        return encodedJson;
    }

    async getSources(): Promise<any> {
        if (!hasValue(this.widget.sources)) {
            return null;
        }

        const { buildDotNetSearchSource } = await import('./searchSource');
        const dnSources =
            await Promise.all(this.widget.sources.map(async i => await buildDotNetSearchSource(i, this.viewId)));
        const encodedJson = buildEncodedJson(dnSources);
        return encodedJson;
    }

    setSearchTerm(term: string) {
        this.widget.searchTerm = term;
    }

    getSearchTerm() {
        return this.widget.searchTerm;
    }

    async search(term: any) {
        if (term.hasOwnProperty('id') && term.hasOwnProperty('type')) {
            // if there's an id, this is probably a geometry, we should convert it
            term = buildJsGeometry(term);
        }
        const response = await this.widget.search(term);
        const {buildDotNetSearchResponse} = await import('./searchResponse');
        const dnResponse = await buildDotNetSearchResponse(response, this.layerId, this.viewId);
        const encodedJson = buildEncodedJson(dnResponse);
        return encodedJson;
    }

    async suggest(term: string) {
        const result = await this.widget.suggest(term);
        const {buildDotNetSuggestResponse} = await import('./suggestResponse');
        const dnResponse = await buildDotNetSuggestResponse(result, this.layerId, this.viewId);
        const encodedJson = buildEncodedJson(dnResponse);
        return encodedJson;
    }

    async getSuggestions() {
        if (!hasValue(this.widget.suggestions)) {
            return null;
        }
        const jsSuggestions = this.widget.suggestions;
        const dotNetSuggestions: any[] = [];
        const {buildDotNetSuggestResult} = await import('./suggestResult');
        for (const jsSuggestion of jsSuggestions!) {
            dotNetSuggestions.push(buildDotNetSuggestResult(jsSuggestion));
        }

        const encodedJson = buildEncodedJson(dotNetSuggestions);
        return encodedJson;
    }
}

export async function buildJsSearchWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsSearchWidgetGenerated} = await import('./searchWidget.gb');
    return await buildJsSearchWidgetGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetSearchWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetSearchWidgetGenerated} = await import('./searchWidget.gb');
    return await buildDotNetSearchWidgetGenerated(jsObject, layerId, viewId);
}
