// Finds the GeoBlazor id of many graphics at once. lookupGeoBlazorGraphicId scans every registered graphic and reads
// each one's uid for every graphic it is asked about, so converting a query result of n features cost n scans of a
// registry that every conversion also grows: 2,000 parcels took several seconds and blocked the page. The index reads
// the registry once and answers each graphic from a map, with the same rule: the same object, or the same uid.
// No imports from geoBlazor.ts, so this module loads under the Node test runner.

export class GraphicIdIndex {
    private readonly byObject: Map<object, string> = new Map<object, string>();
    private readonly byUid: Map<unknown, string> = new Map<unknown, string>();

    // graphicsRefs: layer or view id -> GeoBlazor graphic id -> graphic. Empty entries are removed, as the
    // per-graphic lookup does.
    constructor(graphicsRefs: Record<string, Record<string, any>>) {
        for (const groupId in graphicsRefs) {
            const group = graphicsRefs[groupId];
            if (group === null || group === undefined) {
                continue;
            }

            for (const id in group) {
                const item = group[id];
                if (item === null || item === undefined) {
                    delete group[id];
                    continue;
                }

                this.add(item, id);
            }
        }
    }

    // A graphic with a uid is found by uid: the same object always has the same uid, and the first entry registered
    // with that uid is the one the scan returns. A graphic without a uid can only match itself.
    find(graphic: any): string | null {
        const uid = graphic?.uid;
        if (uid !== null && uid !== undefined) {
            return this.byUid.get(uid) ?? null;
        }

        return this.byObject.get(graphic) ?? null;
    }

    // Records a graphic registered after the index was built, so a later graphic in the same batch finds it.
    // The first id registered for an object or uid wins, matching the scan, which returns the first match.
    add(graphic: any, id: string): void {
        if (!this.byObject.has(graphic)) {
            this.byObject.set(graphic, id);
        }

        const uid = graphic?.uid;
        if (uid !== null && uid !== undefined && !this.byUid.has(uid)) {
            this.byUid.set(uid, id);
        }
    }
}
