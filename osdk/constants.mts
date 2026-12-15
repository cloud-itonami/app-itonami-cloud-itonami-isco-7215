export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7215" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-721-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.riggingcrewsitecoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7215" as const;
export const ONTOLOGY_DISPLAY_NAME = "Rigging Crew Site Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for job-site scheduling, logistics coordination, safety-concern flagging, and rigging-equipment supply-order management for ISCO-08 7215 rigging and cable splicing crews." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/rigging-crew-site-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "JobSite": "siteId",
  "CrewMember": "crewId",
  "SafetyConcern": "concernId",
  "EquipmentOrder": "orderId",
  "WorkRecord": "recordId",
  "GovernorPolicy": "policyId"
} as const;
export const ACTION_BINDINGS = {
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "submit-equipment-order": {
    "objectType": "EquipmentOrder",
    "primaryKey": "orderId"
  },
  "log-coordination-activity": {
    "objectType": "WorkRecord",
    "primaryKey": "recordId"
  },
  "assign-crew-to-site": {
    "objectType": "CrewMember",
    "primaryKey": "crewId"
  },
  "update-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "policyId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
