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

export const objInvitationalContent = defineObject({
  apiName: "InvitationalContent",
  displayName: "Invitational Content",
  pluralDisplayName: "Invitational Contents",
  description: "A digital evangelism artifact proposed by the tomoshibi actor for publication through the evangelism gate.",
  primaryKeyPropertyApiName: "contentId",
  titlePropertyApiName: "contentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contentId: str(),
    title: str(),
    bodyText: str(),
    proposedAt: ts(),
    isAggregateFirst: bool(),
    isOptOutable: bool(),
    isNonCoercive: bool(),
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

export const objEvangelismGate = defineObject({
  apiName: "EvangelismGate",
  displayName: "Evangelism Gate",
  pluralDisplayName: "Evangelism Gates",
  description: "The carve-out scanner (kotodama.organism.sensors.evangelism-gate) that evaluates invitational content against Active Evangelism Doctrine conditions.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateStatus: str(),
    lastEvaluatedAt: ts(),
    aggregateThreshold: int(),
    coercionCheckPassed: bool(),
    targetListCheckPassed: bool(),
    contentId: str(),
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

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A recorded decision by the tomoshibi governor on whether to approve or reject an invitational content artifact.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    rationale: str(),
    decidedAt: ts(),
    governorActorDid: str(),
    confidenceScore: dbl(),
    gateId: str(),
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

export const objLeashCredential = defineObject({
  apiName: "LeashCredential",
  displayName: "Leash Credential",
  pluralDisplayName: "Leash Credentials",
  description: "A minted credential that binds a governor decision to a specific invitational content artifact for controlled publication.",
  primaryKeyPropertyApiName: "credentialId",
  titlePropertyApiName: "credentialId",
  implementsInterfaces: interfaceMapping,
  properties: {
    credentialId: str(),
    mintedAt: ts(),
    expiresAt: ts(),
    isRevoked: bool(),
    credentialScope: str(),
    decisionId: str(),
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

export const objPublicationRecord = defineObject({
  apiName: "PublicationRecord",
  displayName: "Publication Record",
  pluralDisplayName: "Publication Records",
  description: "An immutable record of a gated invitational content artifact that was published through the tomoshibi actor.",
  primaryKeyPropertyApiName: "publicationId",
  titlePropertyApiName: "publicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    publicationId: str(),
    publishedAt: ts(),
    publicationChannel: str(),
    recipientCount: int(),
    credentialId: str(),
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

export const objSuppressionRecord = defineObject({
  apiName: "SuppressionRecord",
  displayName: "Suppression Record",
  pluralDisplayName: "Suppression Records",
  description: "A record of invitational content that was suppressed before or after publication, enforcing opt-out and doctrine compliance.",
  primaryKeyPropertyApiName: "suppressionId",
  titlePropertyApiName: "suppressionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    suppressionId: str(),
    suppressedAt: ts(),
    suppressionReason: str(),
    isPermanent: bool(),
    affectedRecipientCount: int(),
    contentId: str(),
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

export const linkContentEvaluatesGate = defineLink({
  apiName: "contentEvaluatesGate",
  one: {
    object: objInvitationalContent,
    metadata: {
      apiName: "evaluatedByGates",
      displayName: "evaluatedByGates",
      pluralDisplayName: "evaluatedByGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvangelismGate,
    metadata: {
      apiName: "evaluatingContents",
      displayName: "evaluatingContents",
      pluralDisplayName: "evaluatingContents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contentId",
});

export const linkGateYieldsDecision = defineLink({
  apiName: "gateYieldsDecision",
  one: {
    object: objEvangelismGate,
    metadata: {
      apiName: "producedDecisions",
      displayName: "producedDecisions",
      pluralDisplayName: "producedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "producingGate",
      displayName: "producingGate",
      pluralDisplayName: "producingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const linkDecisionMintsCredential = defineLink({
  apiName: "decisionMintsCredential",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "mintedCredentials",
      displayName: "mintedCredentials",
      pluralDisplayName: "mintedCredentials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLeashCredential,
    metadata: {
      apiName: "mintingDecision",
      displayName: "mintingDecision",
      pluralDisplayName: "mintingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkCredentialAuthorizesPublication = defineLink({
  apiName: "credentialAuthorizesPublication",
  one: {
    object: objLeashCredential,
    metadata: {
      apiName: "authorizedPublications",
      displayName: "authorizedPublications",
      pluralDisplayName: "authorizedPublications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationRecord,
    metadata: {
      apiName: "authorizingCredential",
      displayName: "authorizingCredential",
      pluralDisplayName: "authorizingCredential",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "credentialId",
});

export const linkContentSubjectToSuppression = defineLink({
  apiName: "contentSubjectToSuppression",
  one: {
    object: objInvitationalContent,
    metadata: {
      apiName: "suppressionRecords",
      displayName: "suppressionRecords",
      pluralDisplayName: "suppressionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSuppressionRecord,
    metadata: {
      apiName: "suppressedContent",
      displayName: "suppressedContent",
      pluralDisplayName: "suppressedContent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contentId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "tomoshibiEvangelismToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tomoshibiEvangelismGovernedRecords",
      displayName: "tomoshibiEvangelismGovernedRecords",
      pluralDisplayName: "tomoshibiEvangelismGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvitationalContent,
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
  apiName: "tomoshibiEvangelismToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tomoshibiEvangelismDomainItems",
      displayName: "tomoshibiEvangelismDomainItems",
      pluralDisplayName: "tomoshibiEvangelismDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvitationalContent,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionProposeInvitationalContent = defineCreateObjectAction({
  objectType: objInvitationalContent,
  apiName: "propose-invitational-content",
  displayName: "Propose Invitational Content",
  description: "Creates a new invitational content artifact proposed by the tomoshibi actor, validating aggregate-first, opt-outable, and non-coercive doctrine conditions.",
  status: "active",
  parameterConfiguration: {
    contentId: reqStr(),
    title: reqStr(),
    bodyText: reqStr(),
    proposedAt: reqTs(),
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
  description: "Runs the kotodama.organism.sensors.evangelism-gate scanner against a proposed invitational content artifact and updates gate status.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateStatus: reqStr(),
    lastEvaluatedAt: reqTs(),
    aggregateThreshold: reqInt(),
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
  description: "Records a governor decision (APPROVED, REJECTED, or DEFERRED) on an invitational content artifact after gate evaluation.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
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
  description: "Mints a time-bounded credential binding an approved governor decision to a specific invitational content artifact for controlled publication.",
  status: "active",
  parameterConfiguration: {
    credentialId: reqStr(),
    mintedAt: reqTs(),
    expiresAt: reqTs(),
    isRevoked: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishGatedContent = defineCreateObjectAction({
  objectType: objPublicationRecord,
  apiName: "publish-gated-content",
  displayName: "Publish Gated Content",
  description: "Publishes an invitational content artifact through the authorized channel, creating an immutable publication record.",
  status: "active",
  parameterConfiguration: {
    publicationId: reqStr(),
    publishedAt: reqTs(),
    publicationChannel: reqStr(),
    recipientCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSuppressInvitationalContent = defineCreateObjectAction({
  objectType: objSuppressionRecord,
  apiName: "suppress-invitational-content",
  displayName: "Suppress Invitational Content",
  description: "Suppresses an invitational content artifact, creating a suppression record with reason and permanence classification.",
  status: "active",
  parameterConfiguration: {
    suppressionId: reqStr(),
    suppressedAt: reqTs(),
    suppressionReason: reqStr(),
    isPermanent: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
