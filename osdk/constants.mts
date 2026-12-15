export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tomoshibi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tomoshibi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tomoshibievangelismactor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTomoshibi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tomoshibi Lamp Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the tomoshibi (灯) actor — the invitational evangelism publication actor that proposes, gates, and publishes non-coercive witness content through the kotodama evangelism-gate sensor." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tomoshibi-evangelism-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EvangelismGate": "gateId",
  "InvitationalContent": "contentId",
  "GovernorDecision": "decisionId",
  "WitnessJournal": "journalEntryId",
  "SuppressRecord": "suppressId",
  "LeashCredential": "leashId"
} as const;
export const ACTION_BINDINGS = {
  "propose-invitational-content": {
    "objectType": "InvitationalContent",
    "primaryKey": "contentId"
  },
  "evaluate-evangelism-gate": {
    "objectType": "EvangelismGate",
    "primaryKey": "gateId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "suppress-invitational-content": {
    "objectType": "SuppressRecord",
    "primaryKey": "suppressId"
  },
  "mint-leash-credential": {
    "objectType": "LeashCredential",
    "primaryKey": "leashId"
  },
  "publish-gated-content": {
    "objectType": "InvitationalContent",
    "primaryKey": "contentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
