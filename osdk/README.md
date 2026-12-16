<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-sonae — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-sonae-v1`
- **Display Name**: Sonae Pre-Disaster Preparedness Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `sonaePreparednessToRepositoryAnchor` -> `gov.RepositoryAnchor`, `sonaePreparednessToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `HazardSignalRecord` (PK: `entityId`) — An authoritative early-warning signal received from a registered warning source, representing a detected pre-disaster hazard condition.
- `EarlyWarningRelay` (PK: `entityId`) — A dispatched relay event that propagates a hazard signal to downstream preparedness actors and community channels.
- `SiteRiskProfile` (PK: `entityId`) — A risk assessment record for a specific geographic site, capturing vulnerability, exposure, and mitigation posture.
- `PreparednessPlan` (PK: `entityId`) — A structured preparedness plan for a site or community, detailing evacuation routes, resource pre-positioning, and communication protocols.
- `DrillAttestation` (PK: `entityId`) — A formal attestation record documenting the execution and outcome of a preparedness drill.
- `SonaeReadinessReview` (PK: `entityId`) — A governance review cycle that assesses overall preparedness posture and authorizes or denies readiness certification.
