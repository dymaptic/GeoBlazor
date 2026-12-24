namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///    The units of time used in temporal queries and renderers.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<TemporalUnit>))]
public enum TemporalUnit
{
    /// <summary>
    ///    A temporal unit of years.
    /// </summary>
    [EnumMember(Value = "years")]
    Years,

    /// <summary>
    ///    A temporal unit of quarters (three-month periods).
    /// </summary>
    [EnumMember(Value = "quarters")]
    Quarters,

    /// <summary>
    ///    A temporal unit of months.
    /// </summary>
    [EnumMember(Value = "months")]
    Months,

    /// <summary>
    ///    A temporal unit of weeks.
    /// </summary>
    [EnumMember(Value = "weeks")]
    Weeks,

    /// <summary>
    ///    A temporal unit of days.
    /// </summary>
    [EnumMember(Value = "days")]
    Days,

    /// <summary>
    ///    A temporal unit of hours.
    /// </summary>
    [EnumMember(Value = "hours")]
    Hours,

    /// <summary>
    ///    A temporal unit of minutes.
    /// </summary>
    [EnumMember(Value = "minutes")]
    Minutes,

    /// <summary>
    ///    A temporal unit of seconds.
    /// </summary>
    [EnumMember(Value = "seconds")]
    Seconds
}