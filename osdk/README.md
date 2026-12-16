<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tomoshibi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tomoshibi-v1`
- **Display Name**: Tomoshibi Invitational Evangelism Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tomoshibiEvangelismToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tomoshibiEvangelismToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `InvitationalContent` (PK: `contentId`) — A digital evangelism artifact proposed by the tomoshibi actor for publication through the evangelism gate.
- `EvangelismGate` (PK: `gateId`) — The carve-out scanner (kotodama.organism.sensors.evangelism-gate) that evaluates invitational content against Active Evangelism Doctrine conditions.
- `GovernorDecision` (PK: `decisionId`) — A recorded decision by the tomoshibi governor on whether to approve or reject an invitational content artifact.
- `LeashCredential` (PK: `credentialId`) — A minted credential that binds a governor decision to a specific invitational content artifact for controlled publication.
- `PublicationRecord` (PK: `publicationId`) — An immutable record of a gated invitational content artifact that was published through the tomoshibi actor.
- `SuppressionRecord` (PK: `suppressionId`) — A record of invitational content that was suppressed before or after publication, enforcing opt-out and doctrine compliance.
