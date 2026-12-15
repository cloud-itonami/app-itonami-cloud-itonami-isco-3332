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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3332 under ADR-2608130100 and ADR-0093.",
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

export const objEventPlanningSession = defineObject({
  apiName: "EventPlanningSession",
  displayName: "Event Planning Session",
  pluralDisplayName: "Event Planning Sessions",
  description: "A single planning session managed by the EventPlanningActor state graph, tracking the lifecycle from intake through commit or hold.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    eventName: str(),
    currentPhase: str(),
    isCommitted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVenueSetupTask = defineObject({
  apiName: "VenueSetupTask",
  displayName: "Venue Setup Task",
  pluralDisplayName: "Venue Setup Tasks",
  description: "A discrete physical task assigned to the venue-setup robot for on-site logistics and material handling.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    venueName: str(),
    materialCount: int(),
    isCompleted: bool(),
    estimatedDurationMinutes: int(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An immutable audit-ledger record of the EventPlanningGovernor's decision on a planning session, enforcing hard invariants.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    invariantViolations: int(),
    requiresApproval: bool(),
    decidedAt: ts(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEventAdvisorRecommendation = defineObject({
  apiName: "EventAdvisorRecommendation",
  displayName: "Event Advisor Recommendation",
  pluralDisplayName: "Event Advisor Recommendations",
  description: "A recommendation produced by the Event Advisor during the advise phase of the state graph.",
  primaryKeyPropertyApiName: "recommendationId",
  titlePropertyApiName: "recommendationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recommendationId: str(),
    adviceCategory: str(),
    confidenceScore: dbl(),
    isActionable: bool(),
    generatedAt: ts(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicalAiMeasurement = defineObject({
  apiName: "PhysicalAiMeasurement",
  displayName: "Physical AI Measurement",
  pluralDisplayName: "Physical AI Measurements",
  description: "A probe measurement from the physical-AI bot running physics.edn via kotoba.robotics.process.",
  primaryKeyPropertyApiName: "measurementId",
  titlePropertyApiName: "measurementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    measurementId: str(),
    probeResult: str(),
    sensorReading: dbl(),
    isWithinTolerance: bool(),
    measuredAt: ts(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPracticeRecord = defineObject({
  apiName: "PracticeRecord",
  displayName: "Practice Record",
  pluralDisplayName: "Practice Records",
  description: "An independent planning record owned by the event-planning practice, ensuring data sovereignty instead of renting a closed SaaS.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    recordType: str(),
    isPublicOss: bool(),
    retentionDays: int(),
    archivedAt: ts(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionContainsTask = defineLink({
  apiName: "sessionContainsTask",
  one: {
    object: objEventPlanningSession,
    metadata: {
      apiName: "venueSetupTasks",
      displayName: "venueSetupTasks",
      pluralDisplayName: "venueSetupTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVenueSetupTask,
    metadata: {
      apiName: "parentSession",
      displayName: "parentSession",
      pluralDisplayName: "parentSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkSessionGovernedByDecision = defineLink({
  apiName: "sessionGovernedByDecision",
  one: {
    object: objEventPlanningSession,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedSession",
      displayName: "governedSession",
      pluralDisplayName: "governedSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkSessionAdvisedByRecommendation = defineLink({
  apiName: "sessionAdvisedByRecommendation",
  one: {
    object: objEventPlanningSession,
    metadata: {
      apiName: "advisorRecommendations",
      displayName: "advisorRecommendations",
      pluralDisplayName: "advisorRecommendations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEventAdvisorRecommendation,
    metadata: {
      apiName: "advisedSession",
      displayName: "advisedSession",
      pluralDisplayName: "advisedSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkTaskMeasuredByProbe = defineLink({
  apiName: "taskMeasuredByProbe",
  one: {
    object: objVenueSetupTask,
    metadata: {
      apiName: "physicalAiMeasurements",
      displayName: "physicalAiMeasurements",
      pluralDisplayName: "physicalAiMeasurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysicalAiMeasurement,
    metadata: {
      apiName: "measuredTask",
      displayName: "measuredTask",
      pluralDisplayName: "measuredTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkDecisionArchivedInRecord = defineLink({
  apiName: "decisionArchivedInRecord",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "practiceRecords",
      displayName: "practiceRecords",
      pluralDisplayName: "practiceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPracticeRecord,
    metadata: {
      apiName: "archivedDecision",
      displayName: "archivedDecision",
      pluralDisplayName: "archivedDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionInitiatePlanningSession = defineCreateObjectAction({
  objectType: objEventPlanningSession,
  apiName: "initiate-planning-session",
  displayName: "Initiate Planning Session",
  description: "Creates a new EventPlanningSession and transitions it into the intake phase of the state graph.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    eventName: reqStr(),
    currentPhase: reqStr(),
    isCommitted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignVenueSetupTask = defineCreateObjectAction({
  objectType: objVenueSetupTask,
  apiName: "assign-venue-setup-task",
  displayName: "Assign Venue Setup Task",
  description: "Creates a new VenueSetupTask linked to the current session and dispatches it to the venue-setup robot.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    venueName: reqStr(),
    materialCount: reqInt(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Appends an immutable audit-ledger entry recording the EventPlanningGovernor's outcome for a session.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    invariantViolations: reqInt(),
    requiresApproval: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunPhysicsProbe = defineCreateObjectAction({
  objectType: objPhysicalAiMeasurement,
  apiName: "run-physics-probe",
  displayName: "Run Physics Probe",
  description: "Executes physics.edn on kotoba.robotics.process and records the probe measurement result.",
  status: "active",
  parameterConfiguration: {
    measurementId: reqStr(),
    probeResult: reqStr(),
    sensorReading: reqDbl(),
    isWithinTolerance: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchivePracticeRecord = defineCreateObjectAction({
  objectType: objPracticeRecord,
  apiName: "archive-practice-record",
  displayName: "Archive Practice Record",
  description: "Moves a PracticeRecord into the archived state, preserving it in the independent planning ledger.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    recordType: reqStr(),
    isPublicOss: reqBool(),
    retentionDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
