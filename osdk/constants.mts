export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3332" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-333-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.eventplanningisco3332" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3332" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Event Planning Practice" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an ISCO-08 3332 event-planning practice where a governor-gated actor and venue-setup robot manage on-site logistics under a forkable OSS business model." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/event-planning-isco-3332-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EventPlanningSession": "sessionId",
  "VenueSetupTask": "taskId",
  "GovernorDecision": "decisionId",
  "EventAdvisorRecommendation": "recommendationId",
  "PhysicalAiMeasurement": "measurementId",
  "PracticeRecord": "recordId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-planning-session": {
    "objectType": "EventPlanningSession",
    "primaryKey": "sessionId"
  },
  "assign-venue-setup-task": {
    "objectType": "VenueSetupTask",
    "primaryKey": "taskId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "run-physics-probe": {
    "objectType": "PhysicalAiMeasurement",
    "primaryKey": "measurementId"
  },
  "archive-practice-record": {
    "objectType": "PracticeRecord",
    "primaryKey": "recordId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
