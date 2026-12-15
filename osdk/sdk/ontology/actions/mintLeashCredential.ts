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
    actorDid: {
      displayName: 'ActorDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contentId: {
      displayName: 'ContentId';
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
    expiryTimestamp: {
      displayName: 'ExpiryTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    leashId: {
      displayName: 'LeashId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    leashMinted: {
      displayName: 'LeashMinted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    leashVerified: {
      displayName: 'LeashVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    mintTimestamp: {
      displayName: 'MintTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Mint a new leash credential for the tomoshibi actor, signed via attest_sign, authorizing publication of gated content.
   */
  export interface Params {
    readonly actorDid: ActionParam.PrimitiveType<'string'>;

    readonly contentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly leashId: ActionParam.PrimitiveType<'string'>;

    readonly leashMinted: ActionParam.PrimitiveType<'boolean'>;

    readonly leashVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly mintTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mint a new leash credential for the tomoshibi actor, signed via attest_sign, authorizing publication of gated content.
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
 * Mint a new leash credential for the tomoshibi actor, signed via attest_sign, authorizing publication of gated content.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorDid
 * @param {ActionParam.PrimitiveType<"string">} [contentId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiryTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} leashId
 * @param {ActionParam.PrimitiveType<"boolean">} leashMinted
 * @param {ActionParam.PrimitiveType<"boolean">} leashVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} [mintTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface mintLeashCredential extends ActionDefinition<mintLeashCredential.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'mintLeashCredential';
    description: 'Mint a new leash credential for the tomoshibi actor, signed via attest_sign, authorizing publication of gated content.';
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
