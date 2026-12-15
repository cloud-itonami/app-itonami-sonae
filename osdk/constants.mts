export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sonae" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sonae-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sonaepreparedness" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSonae" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sonae Pre-Disaster Preparedness Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for civilian pre-disaster foresight, hazard monitoring, early-warning relay, and community preparedness planning within the Itonami public-operations plane." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sonae-preparedness-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SiteRiskProfile": "entityId",
  "HazardSignalRecord": "entityId",
  "EarlyWarningRelay": "entityId",
  "PreparednessPlan": "entityId",
  "DrillAttestation": "entityId",
  "SonaeReadinessReview": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-hazard-signal": {
    "objectType": "HazardSignalRecord",
    "primaryKey": "entityId"
  },
  "dispatch-early-warning": {
    "objectType": "EarlyWarningRelay",
    "primaryKey": "entityId"
  },
  "update-site-risk-profile": {
    "objectType": "SiteRiskProfile",
    "primaryKey": "entityId"
  },
  "conduct-preparedness-drill": {
    "objectType": "DrillAttestation",
    "primaryKey": "entityId"
  },
  "conclude-readiness-review": {
    "objectType": "SonaeReadinessReview",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
