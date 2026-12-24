namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Possible restrictions on route travel in <see cref="RouteParameters"/>.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<RestrictionAttribute>))]
public enum RestrictionAttribute
{
#pragma warning disable CS1591
    [EnumMember(Value = "any-hazmat-prohibited")]
    AnyHazmatProhibited,
    [EnumMember(Value = "avoid-carpool-roads")]
    AvoidCarpoolRoads,
    [EnumMember(Value = "avoid-express-lanes")]
    AvoidExpressLanes,
    [EnumMember(Value = "avoid-ferries")]
    AvoidFerries,
    [EnumMember(Value = "avoid-gates")]
    AvoidGates,
    [EnumMember(Value = "avoid-limited-access-roads")]
    AvoidLimitedAccessRoads,
    [EnumMember(Value = "avoid-private-roads")]
    AvoidPrivateRoads,
    [EnumMember(Value = "avoid-roads-unsuitable-for-pedestrians")]
    AvoidRoadsUnsuitableForPedestrians,
    [EnumMember(Value = "avoid-stairways")]
    AvoidStairways,
    [EnumMember(Value = "avoid-toll-roads")]
    AvoidTollRoads,
    [EnumMember(Value = "avoid-toll-roads-for-trucks")]
    AvoidTollRoadsForTrucks,
    [EnumMember(Value = "avoid-toll-restricted-roads")]
    AvoidTollRestrictedRoads,
    [EnumMember(Value = "avoid-unpaved-roads")]
    AvoidUnpavedRoads,
    [EnumMember(Value = "axle-count-restriction")]
    AxleCountRestriction,
    [EnumMember(Value = "driving-a-bus")]
    DrivingABus,
    [EnumMember(Value = "driving-a-taxi")]
    DrivingATaxi,
    [EnumMember(Value = "driving-a-truck")]
    DrivingATruck,
    [EnumMember(Value = "driving-an-automobile")]
    DrivingAnAutomobile,
    [EnumMember(Value = "driving-an-emergency-vehicle")]
    DrivingAnEmergencyVehicle,
    [EnumMember(Value = "height-restriction")]
    HeightRestriction,
    [EnumMember(Value = "kingpin-to-rear-axle-length-restriction")]
    KingpinToRearAxleLengthRestriction,
    [EnumMember(Value = "length-restriction")]
    LengthRestriction,
    [EnumMember(Value = "preferred-for-pedestrians")]
    PreferredForPedestrians,
    [EnumMember(Value = "riding-a-motorcycle")]
    RidingAMotorcycle,
    [EnumMember(Value = "roads-under-construction-prohibited")]
    RoadsUnderConstructionProhibited,
    [EnumMember(Value = "semi-or-tractor-with-one-or-more-trailers-prohibited")]
    SemiOrTractorWithOneOrMoreTrailersProhibited,
    [EnumMember(Value = "single-axle-vehicles-prohibited")]
    SingleAxleVehiclesProhibited,
    [EnumMember(Value = "tandem-axle-vehicles-prohibited")]
    TandemAxleVehiclesProhibited,
    [EnumMember(Value = "through-traffic-prohibited")]
    ThroughTrafficProhibited,
    [EnumMember(Value = "truck-with-trailers-restriction")]
    TruckWithTrailersRestriction,
    [EnumMember(Value = "use-preferred-hazmat-routes")]
    UsePreferredHazmatRoutes,
    [EnumMember(Value = "use-preferred-truck-routes")]
    UsePreferredTruckRoutes,
    [EnumMember(Value = "walking")]
    Walking,
    [EnumMember(Value = "weight-restriction")]
    WeightRestriction,
    [EnumMember(Value = "string")]
    String
#pragma warning restore CS1591
}