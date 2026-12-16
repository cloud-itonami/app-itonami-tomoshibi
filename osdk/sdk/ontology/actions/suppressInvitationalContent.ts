import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace suppressInvitationalContent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedRecipientCount: {
      displayName: 'AffectedRecipientCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPermanent: {
      displayName: 'IsPermanent';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    suppressedAt: {
      displayName: 'SuppressedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    suppressionId: {
      displayName: 'SuppressionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    suppressionReason: {
      displayName: 'SuppressionReason';
      multiplicity: false;
      nullable: false;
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
   * Suppresses an invitational content artifact, creating a suppression record with reason and permanence classification.
   */
  export interface Params {
    readonly affectedRecipientCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPermanent: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly suppressedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly suppressionId: ActionParam.PrimitiveType<'string'>;

    readonly suppressionReason: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Suppresses an invitational content artifact, creating a suppression record with reason and permanence classification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: suppressInvitationalContent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<suppressInvitationalContent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Suppresses an invitational content artifact, creating a suppression record with reason and permanence classification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [affectedRecipientCount]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [contentId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isPermanent
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} suppressedAt
 * @param {ActionParam.PrimitiveType<"string">} suppressionId
 * @param {ActionParam.PrimitiveType<"string">} suppressionReason
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface suppressInvitationalContent extends ActionDefinition<suppressInvitationalContent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'suppressInvitationalContent';
    description: 'Suppresses an invitational content artifact, creating a suppression record with reason and permanence classification.';
    displayName: 'Suppress Invitational Content';
    modifiedEntities: {
      SuppressionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: suppressInvitationalContent.ParamsDefinition;
    rid: 'ri.action.suppress-invitational-content';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'suppress-invitational-content';

    signatures: suppressInvitationalContent.Signatures;
  };
  apiName: 'suppressInvitationalContent';
  type: 'action';
  unsanitizedApiName: 'suppress-invitational-content';
  osdkMetadata: typeof $osdkMetadata;
}

export const suppressInvitationalContent: suppressInvitationalContent = {
  apiName: 'suppressInvitationalContent',
  type: 'action',
  unsanitizedApiName: 'suppress-invitational-content',
  osdkMetadata: $osdkMetadata,
};
