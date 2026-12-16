import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace mintLeashCredential {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    credentialId: {
      displayName: 'CredentialId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    credentialScope: {
      displayName: 'CredentialScope';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRevoked: {
      displayName: 'IsRevoked';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    mintedAt: {
      displayName: 'MintedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mints a time-bounded credential binding an approved governor decision to a specific invitational content artifact for controlled publication.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly credentialId: ActionParam.PrimitiveType<'string'>;

    readonly credentialScope?: ActionParam.PrimitiveType<'string'> | null;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRevoked: ActionParam.PrimitiveType<'boolean'>;

    readonly mintedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mints a time-bounded credential binding an approved governor decision to a specific invitational content artifact for controlled publication.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: mintLeashCredential.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<mintLeashCredential.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mints a time-bounded credential binding an approved governor decision to a specific invitational content artifact for controlled publication.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} credentialId
 * @param {ActionParam.PrimitiveType<"string">} [credentialScope]
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiresAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isRevoked
 * @param {ActionParam.PrimitiveType<"timestamp">} mintedAt
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface mintLeashCredential extends ActionDefinition<mintLeashCredential.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'mintLeashCredential';
    description: 'Mints a time-bounded credential binding an approved governor decision to a specific invitational content artifact for controlled publication.';
    displayName: 'Mint Leash Credential';
    modifiedEntities: {
      LeashCredential: {
        created: true;
        modified: false;
      };
    };
    parameters: mintLeashCredential.ParamsDefinition;
    rid: 'ri.action.mint-leash-credential';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mint-leash-credential';

    signatures: mintLeashCredential.Signatures;
  };
  apiName: 'mintLeashCredential';
  type: 'action';
  unsanitizedApiName: 'mint-leash-credential';
  osdkMetadata: typeof $osdkMetadata;
}

export const mintLeashCredential: mintLeashCredential = {
  apiName: 'mintLeashCredential',
  type: 'action',
  unsanitizedApiName: 'mint-leash-credential',
  osdkMetadata: $osdkMetadata,
};
