import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objHazardSignalRecord = defineObject({
  apiName: "HazardSignalRecord",
  displayName: "Hazard Signal Record",
  pluralDisplayName: "Hazard Signal Records",
  description: "An authoritative early-warning signal received from a registered warning source, representing a detected pre-disaster hazard condition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalSource: str(),
    hazardCategory: str(),
    severityLevel: int(),
    detectedAt: ts(),
    relayStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEarlyWarningRelay = defineObject({
  apiName: "EarlyWarningRelay",
  displayName: "Early Warning Relay",
  pluralDisplayName: "Early Warning Relays",
  description: "A dispatched relay event that propagates a hazard signal to downstream preparedness actors and community channels.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dispatchedAt: ts(),
    targetChannels: str(),
    acknowledgedAt: ts(),
    relayConfirmed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSiteRiskProfile = defineObject({
  apiName: "SiteRiskProfile",
  displayName: "Site Risk Profile",
  pluralDisplayName: "Site Risk Profiles",
  description: "A risk assessment record for a specific geographic site, capturing vulnerability, exposure, and mitigation posture.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    riskScore: dbl(),
    populationAtRisk: int(),
    lastAssessedAt: ts(),
    mitigationActive: bool(),
    vulnerableGroupCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPreparednessPlan = defineObject({
  apiName: "PreparednessPlan",
  displayName: "Preparedness Plan",
  pluralDisplayName: "Preparedness Plans",
  description: "A structured preparedness plan for a site or community, detailing evacuation routes, resource pre-positioning, and communication protocols.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planVersion: str(),
    evacuationRoutes: str(),
    resourceStagingPoints: int(),
    lastReviewedAt: ts(),
    planActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDrillAttestation = defineObject({
  apiName: "DrillAttestation",
  displayName: "Drill Attestation",
  pluralDisplayName: "Drill Attestations",
  description: "A formal attestation record documenting the execution and outcome of a preparedness drill.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    drillType: str(),
    conductedAt: ts(),
    participantCount: int(),
    responseTimeSeconds: dbl(),
    attestedBy: str(),
    drillPassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSonaeReadinessReview = defineObject({
  apiName: "SonaeReadinessReview",
  displayName: "Sonae Readiness Review",
  pluralDisplayName: "Sonae Readiness Reviews",
  description: "A governance review cycle that assesses overall preparedness posture and authorizes or denies readiness certification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewScope: str(),
    reviewerIdentity: str(),
    concludedAt: ts(),
    readinessScore: dbl(),
    certificationGranted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHazardSignalToRelay = defineLink({
  apiName: "hazardSignalToRelay",
  one: {
    object: objHazardSignalRecord,
    metadata: {
      apiName: "relayEvents",
      displayName: "relayEvents",
      pluralDisplayName: "relayEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEarlyWarningRelay,
    metadata: {
      apiName: "sourceSignal",
      displayName: "sourceSignal",
      pluralDisplayName: "sourceSignal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteRiskToPreparednessPlan = defineLink({
  apiName: "siteRiskToPreparednessPlan",
  one: {
    object: objSiteRiskProfile,
    metadata: {
      apiName: "associatedPlans",
      displayName: "associatedPlans",
      pluralDisplayName: "associatedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPreparednessPlan,
    metadata: {
      apiName: "riskProfile",
      displayName: "riskProfile",
      pluralDisplayName: "riskProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPreparednessPlanToDrillAttestation = defineLink({
  apiName: "preparednessPlanToDrillAttestation",
  one: {
    object: objPreparednessPlan,
    metadata: {
      apiName: "drillRecords",
      displayName: "drillRecords",
      pluralDisplayName: "drillRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrillAttestation,
    metadata: {
      apiName: "governingPlan",
      displayName: "governingPlan",
      pluralDisplayName: "governingPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDrillAttestationToReadinessReview = defineLink({
  apiName: "drillAttestationToReadinessReview",
  one: {
    object: objDrillAttestation,
    metadata: {
      apiName: "supportingAttestations",
      displayName: "supportingAttestations",
      pluralDisplayName: "supportingAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSonaeReadinessReview,
    metadata: {
      apiName: "reviewContext",
      displayName: "reviewContext",
      pluralDisplayName: "reviewContext",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteRiskToHazardSignal = defineLink({
  apiName: "siteRiskToHazardSignal",
  one: {
    object: objSiteRiskProfile,
    metadata: {
      apiName: "observedSignals",
      displayName: "observedSignals",
      pluralDisplayName: "observedSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHazardSignalRecord,
    metadata: {
      apiName: "riskSubject",
      displayName: "riskSubject",
      pluralDisplayName: "riskSubject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "sonaePreparednessToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "sonaePreparednessGovernedRecords",
      displayName: "sonaePreparednessGovernedRecords",
      pluralDisplayName: "sonaePreparednessGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHazardSignalRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "sonaePreparednessToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "sonaePreparednessDomainItems",
      displayName: "sonaePreparednessDomainItems",
      pluralDisplayName: "sonaePreparednessDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHazardSignalRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterHazardSignal = defineCreateObjectAction({
  objectType: objHazardSignalRecord,
  apiName: "register-hazard-signal",
  displayName: "Register Hazard Signal",
  description: "Registers a new hazard signal from an authoritative warning source into the ontology, initiating the early-warning relay pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalSource: reqStr(),
    hazardCategory: reqStr(),
    severityLevel: reqInt(),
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
  description: "Dispatches an early warning relay event linked to a registered hazard signal, propagating the alert to downstream preparedness actors.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dispatchedAt: reqTs(),
    targetChannels: reqStr(),
    acknowledgedAt: reqTs(),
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
  description: "Updates the risk score, population-at-risk, and mitigation status for a site risk profile based on new assessment data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteName: reqStr(),
    riskScore: reqDbl(),
    populationAtRisk: reqInt(),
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
  description: "Records the execution of a preparedness drill and generates an attestation with measured response metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    drillType: reqStr(),
    conductedAt: reqTs(),
    participantCount: reqInt(),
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
  description: "Concludes a readiness review cycle by computing the composite readiness score and granting or denying certification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewScope: reqStr(),
    reviewerIdentity: reqStr(),
    concludedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
