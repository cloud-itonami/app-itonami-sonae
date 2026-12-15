import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-sonae under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSiteRiskProfile = defineObject({
  apiName: "SiteRiskProfile",
  displayName: "Site Risk Profile",
  pluralDisplayName: "Site Risk Profiles",
  description: "Assessed risk profile for a geographic site, capturing hazard exposure, vulnerability, and historical incident data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    latitude: dbl(),
    longitude: dbl(),
    riskLevel: str(),
    populationDensity: int(),
    lastAssessment: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHazardSignalRecord = defineObject({
  apiName: "HazardSignalRecord",
  displayName: "Hazard Signal Record",
  pluralDisplayName: "Hazard Signal Records",
  description: "Recorded hazard signal from an authoritative monitoring source, representing a detected precursor event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalSource: str(),
    hazardType: str(),
    severity: int(),
    detectedAt: ts(),
    confidence: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEarlyWarningRelay = defineObject({
  apiName: "EarlyWarningRelay",
  displayName: "Early Warning Relay",
  pluralDisplayName: "Early Warning Relays",
  description: "Relayed early-warning message dispatched to downstream actors and community channels based on confirmed hazard signals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    relayChannel: str(),
    messageContent: str(),
    dispatchedAt: ts(),
    acknowledged: bool(),
    targetAudience: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPreparednessPlan = defineObject({
  apiName: "PreparednessPlan",
  displayName: "Preparedness Plan",
  pluralDisplayName: "Preparedness Plans",
  description: "Community-level preparedness plan documenting mitigation measures, resource pre-positioning, and evacuation readiness.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planName: str(),
    coverageArea: str(),
    resourceInventory: str(),
    lastReviewed: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDrillAttestation = defineObject({
  apiName: "DrillAttestation",
  displayName: "Drill Attestation",
  pluralDisplayName: "Drill Attestations",
  description: "Attestation record for a preparedness drill or exercise, verifying readiness and documenting outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    drillName: str(),
    participatingUnits: int(),
    conductedAt: ts(),
    outcome: str(),
    attestedBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSonaeReadinessReview = defineObject({
  apiName: "SonaeReadinessReview",
  displayName: "Sonae Readiness Review",
  pluralDisplayName: "Sonae Readiness Reviews",
  description: "Periodic readiness review assessing the overall preparedness posture across all monitored sites and plans.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewPeriod: str(),
    overallReadiness: str(),
    sitesReviewed: int(),
    concludedAt: ts(),
    actionItemsOpen: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteRiskProfileHasHazardSignal = defineLink({
  apiName: "siteRiskProfileHasHazardSignal",
  one: {
    object: objSiteRiskProfile,
    metadata: {
      apiName: "hazardSignals",
      displayName: "hazardSignals",
      pluralDisplayName: "hazardSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHazardSignalRecord,
    metadata: {
      apiName: "riskProfile",
      displayName: "riskProfile",
      pluralDisplayName: "riskProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHazardSignalTriggeredWarningRelay = defineLink({
  apiName: "hazardSignalTriggeredWarningRelay",
  one: {
    object: objHazardSignalRecord,
    metadata: {
      apiName: "warningRelays",
      displayName: "warningRelays",
      pluralDisplayName: "warningRelays",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEarlyWarningRelay,
    metadata: {
      apiName: "triggeringSignal",
      displayName: "triggeringSignal",
      pluralDisplayName: "triggeringSignal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteRiskProfileCoveredByPlan = defineLink({
  apiName: "siteRiskProfileCoveredByPlan",
  one: {
    object: objSiteRiskProfile,
    metadata: {
      apiName: "preparednessPlans",
      displayName: "preparednessPlans",
      pluralDisplayName: "preparednessPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPreparednessPlan,
    metadata: {
      apiName: "coveredSite",
      displayName: "coveredSite",
      pluralDisplayName: "coveredSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPreparednessPlanValidatedByDrill = defineLink({
  apiName: "preparednessPlanValidatedByDrill",
  one: {
    object: objPreparednessPlan,
    metadata: {
      apiName: "drillAttestations",
      displayName: "drillAttestations",
      pluralDisplayName: "drillAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrillAttestation,
    metadata: {
      apiName: "validatedPlan",
      displayName: "validatedPlan",
      pluralDisplayName: "validatedPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReadinessReviewCoversSite = defineLink({
  apiName: "readinessReviewCoversSite",
  one: {
    object: objSonaeReadinessReview,
    metadata: {
      apiName: "reviewedSites",
      displayName: "reviewedSites",
      pluralDisplayName: "reviewedSites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSiteRiskProfile,
    metadata: {
      apiName: "reviewingReview",
      displayName: "reviewingReview",
      pluralDisplayName: "reviewingReview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterHazardSignal = defineCreateObjectAction({
  objectType: objHazardSignalRecord,
  apiName: "register-hazard-signal",
  displayName: "Register Hazard Signal",
  description: "Registers a new hazard signal from an authoritative monitoring source into the ontology for downstream processing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalSource: reqStr(),
    hazardType: reqStr(),
    severity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchEarlyWarning = defineCreateObjectAction({
  objectType: objEarlyWarningRelay,
  apiName: "dispatch-early-warning",
  displayName: "Dispatch Early Warning",
  description: "Creates and dispatches an early-warning relay message to designated downstream actors and community channels.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    relayChannel: reqStr(),
    messageContent: reqStr(),
    dispatchedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateSiteRiskProfile = defineCreateObjectAction({
  objectType: objSiteRiskProfile,
  apiName: "update-site-risk-profile",
  displayName: "Update Site Risk Profile",
  description: "Updates the risk assessment for a geographic site, recalculating aggregate risk level and population exposure metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteName: reqStr(),
    latitude: reqDbl(),
    longitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductPreparednessDrill = defineCreateObjectAction({
  objectType: objDrillAttestation,
  apiName: "conduct-preparedness-drill",
  displayName: "Conduct Preparedness Drill",
  description: "Records the completion of a preparedness drill exercise and generates an attestation with outcome classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    drillName: reqStr(),
    participatingUnits: reqInt(),
    conductedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConcludeReadinessReview = defineCreateObjectAction({
  objectType: objSonaeReadinessReview,
  apiName: "conclude-readiness-review",
  displayName: "Conclude Readiness Review",
  description: "Finalizes a periodic readiness review, setting the overall readiness assessment and tallying open action items.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewPeriod: reqStr(),
    overallReadiness: reqStr(),
    sitesReviewed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
