namespace dymaptic.GeoBlazor.Interfaces;

public partial interface IViewHit
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     The point geometry in the spatial reference of the view corresponding with the input screen coordinates.
    /// </summary>
    Point? MapPoint { get; }
}