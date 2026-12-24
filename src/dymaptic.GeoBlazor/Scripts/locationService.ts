import * as locator from '@arcgis/core/rest/locator';
import type {DotNetAddressCandidate, DotNetExtent, DotNetPoint, DotNetSpatialReference} from './definitions';
import {hasValue} from './geoBlazor';
import type AddressCandidate from '@arcgis/core/rest/support/AddressCandidate';
import type Point from '@arcgis/core/geometry/Point';
import {buildJsExtent} from './extent';
import {buildJsSpatialReference} from './spatialReference';
import {buildJsPoint} from './point';
import type {SuggestLocationsParametersProperties as locatorSuggestLocationsParams} from '@arcgis/core/rest/support/SuggestLocationsParameters';
import type {LocationToAddressParametersProperties as locatorLocationToAddressParams} from '@arcgis/core/rest/support/LocationToAddressParameters';
import type {AddressToLocationsParametersProperties as locatorAddressToLocationsParams} from '@arcgis/core/rest/support/AddressToLocationsParameters';
import type {AddressesToLocationsParametersProperties as locatorAddressesToLocationsParams} from '@arcgis/core/rest/support/AddressesToLocationsParameters';
import type SuggestionResult from '@arcgis/core/rest/support/SuggestionCandidate';
import BaseComponent from './baseComponent';

export default class LocatorWrapper extends BaseComponent {

    async addressesToLocations(url: string, addresses: any, countryCode: string | null,
        categories: string[] | null, locationType: string | null,
        outSpatialReference: DotNetSpatialReference | null,
        requestOptions: any | null,  addressSearchString: string,)
        : Promise<any | null> {

        if (!hasValue(addressSearchString)) {
            addressSearchString = 'address';
        }

        let params;

        if (Array.isArray(addresses) && addresses.length > 0 && typeof addresses[0] === 'string') {
            // Handle string address
            const addressArray = [];
            addresses.forEach((address, index) => {
                // @ts-ignore
                addressArray.push({
                    'OBJECTID': index,
                    [addressSearchString]: address
                });
            });

            params = {addresses: addressArray} as locatorAddressesToLocationsParams;
        } else {
            // Handle object[] address (like {street, city, state, zone})
            params = {addresses: addresses} as locatorAddressesToLocationsParams;
        }

        if (hasValue(categories)) {
            params.categories = categories as string[];
        }
        if (hasValue(countryCode)) {
            params.countryCode = countryCode as string;
        }

        if (hasValue(locationType)) {
            params.locationType = locationType as string;
        }
        if (hasValue(outSpatialReference)) {
            params.outSpatialReference = buildJsSpatialReference(outSpatialReference as DotNetSpatialReference) as any;
        }

        let result: AddressCandidate[];
        if (hasValue(requestOptions)) {
            result = await locator.addressesToLocations(url, params, requestOptions);
        } else {
            result = await locator.addressesToLocations(url, params);
        }

        const {buildDotNetAddressCandidate} = await import('./addressCandidate');
        return result.map(r => buildDotNetAddressCandidate(r));
    }

    async addressToLocations(url: string, address: any, categories: string[] | null, countryCode: string | null,
        forStorage: boolean | null, location: DotNetPoint | null, locationType: string | null,
        magicKey: string | null, maxLocations: number | null, outFields: string[] | null,
        outSpatialReference: DotNetSpatialReference | null, searchExtent: DotNetExtent | null,
        requestOptions: any | null, addressSearchString: string)
        : Promise<any | null> {
        let params;
        if (!hasValue(addressSearchString)) {
            addressSearchString = 'Address';
        }
        if (!hasValue(address)) {
            // Fallback: ensure params is always initialized
            params = {address: {}} as locatorAddressToLocationsParams;
        }
        if (typeof address === 'string') {
            // Handle string address
            params = {address: {[addressSearchString]: address}} as locatorAddressToLocationsParams;
        } else if (typeof address === 'object' && address !== null) {
            // Handle object address (like {street, city, state, zone})
            params = {address: address} as locatorAddressToLocationsParams;
        } else {
            // Fallback: ensure params is always initialized
            params = {address: {}} as locatorAddressToLocationsParams;
        }

        if (hasValue(categories)) {
            params.categories = categories as string[];
        }
        if (hasValue(countryCode)) {
            params.countryCode = countryCode as string;
        }
        if (hasValue(forStorage)) {
            params.forStorage = forStorage as boolean;
        }
        if (hasValue(location)) {
            params.location = buildJsPoint(location as DotNetPoint) as Point;
        }
        if (hasValue(locationType)) {
            params.locationType = locationType as string;
        }
        if (hasValue(magicKey)) {
            params.magicKey = magicKey as string;
        }
        if (hasValue(maxLocations)) {
            params.maxLocations = maxLocations as number;
        }
        if (hasValue(outFields)) {
            params.outFields = outFields as string[];
        }
        if (hasValue(outSpatialReference)) {
            params.outSpatialReference = buildJsSpatialReference(outSpatialReference as DotNetSpatialReference) as any;
        }
        if (hasValue(searchExtent)) {
            params.searchExtent = buildJsExtent(searchExtent as DotNetExtent, null);
        }

        let result: AddressCandidate[];

        if (hasValue(requestOptions)) {
            result = await locator.addressToLocations(url, params, requestOptions);
        } else {
            result = await locator.addressToLocations(url, params);
        }

        const {buildDotNetAddressCandidate} = await import('./addressCandidate');
        return result.map(r => buildDotNetAddressCandidate(r));
    }

    async locationToAddress(url: string, location: DotNetPoint, locationType: string | null,
        outSpatialReference: DotNetSpatialReference | null, requestOptions: any | null)
        : Promise<DotNetAddressCandidate | null> {
        const params = {
            location: buildJsPoint(location)
        } as locatorLocationToAddressParams;

        if (hasValue(locationType)) {
            params.locationType = locationType as any;
        }
        if (hasValue(outSpatialReference)) {
            params.outSpatialReference = buildJsSpatialReference(outSpatialReference as DotNetSpatialReference) as any;
        }

        let result: AddressCandidate;

        if (hasValue(requestOptions)) {
            result = await locator.locationToAddress(url, params, requestOptions);
        } else {
            result = await locator.locationToAddress(url, params);
        }

        const {buildDotNetAddressCandidate} = await import('./addressCandidate');
        return buildDotNetAddressCandidate(result);
    }

    async suggestLocations(url: string, location: DotNetPoint, text: string, categories: string[] | null,
        requestOptions: any | null)
        : Promise<SuggestionResult[] | null> {
        const params = {
            location: buildJsPoint(location), text: text
        } as locatorSuggestLocationsParams;

        if (hasValue(categories)) {
            params.categories = categories as string[];
        }

        if (hasValue(requestOptions)) {
            return await locator.suggestLocations(url, params, requestOptions);
        }

        return await locator.suggestLocations(url, params);
    }
}

export async function buildJsLocationService(
    _dotNetObject: any,
    _layerId: string | null,
    _viewId: string | null): Promise<any> {
    // not used
}

export async function buildDotNetLocationService(
    _jsObject: any,
    _layerId: string | null,
    _viewId: string | null): Promise<any> {
    // not used
}
