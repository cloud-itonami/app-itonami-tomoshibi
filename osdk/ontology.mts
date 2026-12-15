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
  description: "Common governed interface for cloud-itonami/app-itonami-tomoshibi under ADR-2608130100 and ADR-0093.",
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

export const objEvangelismGate = defineObject({
  apiName: "EvangelismGate",
  displayName: "Evangelism Gate",
  pluralDisplayName: "Evangelism Gates",
  description: "A kotodama.organism.sensors.evangelism-gate carve-out scanner instance that evaluates whether proposed invitational content satisfies the Active Evangelism Doctrine conditions (agg",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    scannerVersion: str(),
    aggregateFirstEnforced: bool(),
    optOutRespected: bool(),
    nonCoerciveVerified: bool(),
    lastScanTimestamp: ts(),
    contentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInvitationalContent = defineObject({
  apiName: "InvitationalContent",
  displayName: "Invitational Content",
  pluralDisplayName: "Invitational Contents",
  description: "A proposed piece of digital witness content — the digital half of itonami's Active Evangelism Doctrine — that must pass the evangelism gate before publication.",
  primaryKeyPropertyApiName: "contentId",
  titlePropertyApiName: "contentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contentId: str(),
    contentTitle: str(),
    contentBody: str(),
    doctrineSection: str(),
    draftTimestamp: ts(),
    publicationStatus: str(),
    suppressId: str(),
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
  description: "A decision record produced by the tomoshibi governor when evaluating whether to approve, hold, or reject an invitational content artifact based on gate results and doctrine complia",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    rationale: str(),
    decisionTimestamp: ts(),
    governorActorDid: str(),
    contentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWitnessJournal = defineObject({
  apiName: "WitnessJournal",
  displayName: "Witness Journal",
  pluralDisplayName: "Witness Journals",
  description: "An append-only journal entry recording events in the tomoshibi actor lifecycle — content proposals, gate evaluations, governor decisions, and publications.",
  primaryKeyPropertyApiName: "journalEntryId",
  titlePropertyApiName: "journalEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    journalEntryId: str(),
    eventType: str(),
    eventPayload: str(),
    eventTimestamp: ts(),
    journalSequence: int(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuppressRecord = defineObject({
  apiName: "SuppressRecord",
  displayName: "Suppress Record",
  pluralDisplayName: "Suppress Records",
  description: "A record of content that has been suppressed from publication, either by the suppress module or by an opt-out signal, ensuring non-coercive delivery per the Active Evangelism Doctr",
  primaryKeyPropertyApiName: "suppressId",
  titlePropertyApiName: "suppressId",
  implementsInterfaces: interfaceMapping,
  properties: {
    suppressId: str(),
    suppressedContentId: str(),
    suppressReason: str(),
    suppressTimestamp: ts(),
    suppressReversible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLeashCredential = defineObject({
  apiName: "LeashCredential",
  displayName: "Leash Credential",
  pluralDisplayName: "Leash Credentials",
  description: "A cryptographic leash credential used by the tomoshibi actor to attest its authority for publishing gated invitational content, signed via attest_sign and verified via verify_leash",
  primaryKeyPropertyApiName: "leashId",
  titlePropertyApiName: "leashId",
  implementsInterfaces: interfaceMapping,
  properties: {
    leashId: str(),
    actorDid: str(),
    leashMinted: bool(),
    leashVerified: bool(),
    mintTimestamp: ts(),
    expiryTimestamp: ts(),
    contentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGatedByEvangelismGate = defineLink({
  apiName: "gatedByEvangelismGate",
  one: {
    object: objInvitationalContent,
    metadata: {
      apiName: "gatedContent",
      displayName: "gatedContent",
      pluralDisplayName: "gatedContent",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvangelismGate,
    metadata: {
      apiName: "gateEvaluations",
      displayName: "gateEvaluations",
      pluralDisplayName: "gateEvaluations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contentId",
});

export const linkDecidedByGovernor = defineLink({
  apiName: "decidedByGovernor",
  one: {
    object: objInvitationalContent,
    metadata: {
      apiName: "decidedContent",
      displayName: "decidedContent",
      pluralDisplayName: "decidedContent",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contentId",
});

export const linkJournalizedInWitness = defineLink({
  apiName: "journalizedInWitness",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "journalEntries",
      displayName: "journalEntries",
      pluralDisplayName: "journalEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWitnessJournal,
    metadata: {
      apiName: "journalizedDecision",
      displayName: "journalizedDecision",
      pluralDisplayName: "journalizedDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkSuppressesContent = defineLink({
  apiName: "suppressesContent",
  one: {
    object: objSuppressRecord,
    metadata: {
      apiName: "suppressedContent",
      displayName: "suppressedContent",
      pluralDisplayName: "suppressedContent",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvitationalContent,
    metadata: {
      apiName: "suppressRecords",
      displayName: "suppressRecords",
      pluralDisplayName: "suppressRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "suppressId",
});

export const linkAuthorizedByLeash = defineLink({
  apiName: "authorizedByLeash",
  one: {
    object: objInvitationalContent,
    metadata: {
      apiName: "authorizedContent",
      displayName: "authorizedContent",
      pluralDisplayName: "authorizedContent",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLeashCredential,
    metadata: {
      apiName: "authorizingLeashes",
      displayName: "authorizingLeashes",
      pluralDisplayName: "authorizingLeashes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contentId",
});

export const actionProposeInvitationalContent = defineCreateObjectAction({
  objectType: objInvitationalContent,
  apiName: "propose-invitational-content",
  displayName: "Propose Invitational Content",
  description: "Create a new invitational content artifact in draft status, initiating the evangelism gate evaluation pipeline.",
  status: "active",
  parameterConfiguration: {
    contentId: reqStr(),
    contentTitle: reqStr(),
    contentBody: reqStr(),
    doctrineSection: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateEvangelismGate = defineCreateObjectAction({
  objectType: objEvangelismGate,
  apiName: "evaluate-evangelism-gate",
  displayName: "Evaluate Evangelism Gate",
  description: "Run the kotodama evangelism-gate scanner against a proposed invitational content artifact and record the gate evaluation result.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    scannerVersion: reqStr(),
    aggregateFirstEnforced: reqBool(),
    optOutRespected: reqBool(),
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
  description: "Log a governor decision (approve, hold, or reject) for a gated invitational content artifact based on gate results and doctrine compliance.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    rationale: reqStr(),
    decisionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSuppressInvitationalContent = defineCreateObjectAction({
  objectType: objSuppressRecord,
  apiName: "suppress-invitational-content",
  displayName: "Suppress Invitational Content",
  description: "Create a suppression record for invitational content, either via opt-out signal or governor hold, ensuring non-coercive delivery.",
  status: "active",
  parameterConfiguration: {
    suppressId: reqStr(),
    suppressedContentId: reqStr(),
    suppressReason: reqStr(),
    suppressTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMintLeashCredential = defineCreateObjectAction({
  objectType: objLeashCredential,
  apiName: "mint-leash-credential",
  displayName: "Mint Leash Credential",
  description: "Mint a new leash credential for the tomoshibi actor, signed via attest_sign, authorizing publication of gated content.",
  status: "active",
  parameterConfiguration: {
    leashId: reqStr(),
    actorDid: reqStr(),
    leashMinted: reqBool(),
    leashVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishGatedContent = defineCreateObjectAction({
  objectType: objInvitationalContent,
  apiName: "publish-gated-content",
  displayName: "Publish Gated Content",
  description: "Transition a governor-approved invitational content artifact to published status, contingent on a valid leash credential.",
  status: "active",
  parameterConfiguration: {
    contentId: reqStr(),
    contentTitle: reqStr(),
    contentBody: reqStr(),
    doctrineSection: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
