# Security Policy

## Reporting a vulnerability

Please do not open a public issue for a security problem.

Email `geoblazor@dymaptic.com`.

Include what you can of the following: the affected version, a description of the issue, steps or code to reproduce
it, and any proof-of-concept you have. If you are unsure whether something is a security issue, report it anyway and
we will sort it out.

## What happens next

We will confirm receipt, tell you whether we can reproduce the issue, and keep you updated as we work on it. We will
credit you in the published advisory if you want the credit.

We publish advisories as GitHub security advisories on this repository. GitHub reviews published advisories for its
Advisory Database and may send Dependabot alerts to affected repositories. We coordinate the public disclosure date
with you.

## Supported versions

| Version | Supported |
| --- | --- |
| GeoBlazor 5.x (`dymaptic.GeoBlazor`) | Yes |

Security fixes for supported versions are published to everyone. They are not gated behind a registration key, a
support contract, or any other condition.

You can report a problem in any version, including unsupported ones. We still assess and record those reports, even
when no fixed release will follow.

## Scope

This policy covers GeoBlazor: the library in this repository, the `dymaptic.GeoBlazor`, `dymaptic.GeoBlazor.Core`,
and `dymaptic.GeoBlazor.Pro` packages on NuGet, and the sample applications in `dymaptic/GeoBlazor-Samples`. Report
a problem in any of them by email.

Also use this address to report a compromised GeoBlazor package on NuGet, or a suspected compromise of our build,
signing, or publishing credentials.

The following belong with the party that operates them:

- Esri's ArcGIS services, and bugs in the ArcGIS Maps SDK for JavaScript itself. Report those to Esri. GeoBlazor
  bundles its own copy of the ArcGIS Maps SDK for JavaScript, the ArcGIS map components, the Calcite components, and
  `protobufjs` into its scripts. If a vulnerability in one of them affects GeoBlazor, please tell us too. Updating
  the bundled copy takes a GeoBlazor release.
- Your own application code, hosting, and configuration.

## Disclosure

We follow coordinated disclosure. Please keep a vulnerability private until we publish an advisory or agree on a date
with you. When a report also affects another project, such as a dependency we bundle, we share it privately with that
project's maintainers and coordinate the date with them too.

We do not operate a bug bounty program.
