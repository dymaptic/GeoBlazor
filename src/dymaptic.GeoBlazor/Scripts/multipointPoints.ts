// ArcGIS stores a multipoint's points as coordinate arrays, while .NET's Multipoint.Points is a list of Point
// objects. This module turns one into the other, and lives apart from multipoint.ts so a node test can import it
// without pulling in @arcgis/core.

/**
 * Converts ArcGIS multipoint coordinate arrays into the point objects the .NET Multipoint reader expects.
 * Only x and y are guaranteed. z and m follow in that order, so the index of m shifts when z is absent, which
 * is what the geometry's hasZ and hasM flags say.
 */
export function buildDotNetMultipointPoints(points: number[][], hasZ: boolean, hasM: boolean): any[] {
    return points.map(coordinates => {
        const point: any = {
            type: 'point',
            x: coordinates[0],
            y: coordinates[1]
        };

        if (hasZ) {
            point.z = coordinates[2];
        }

        if (hasM) {
            point.m = coordinates[hasZ ? 3 : 2];
        }

        return point;
    });
}
