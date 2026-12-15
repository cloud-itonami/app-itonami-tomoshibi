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
    suppressedContentId: {
      displayName: 'SuppressedContentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    suppressId: {
      displayName: 'SuppressId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    suppressReason: {
      displayName: 'SuppressReason';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    suppressReversible: {
      displayName: 'SuppressReversible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    suppressTimestamp: {
      displayName: 'SuppressTimestamp';
      multiplicity: false;
      nullable: false;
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
   * Create a suppression record for invitational content, either via opt-out signal or governor hold, ensuring non-coercive delivery.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly suppressedContentId: ActionParam.PrimitiveType<'string'>;

    readonly suppressId: ActionParam.PrimitiveType<'string'>;

    readonly suppressReason: ActionParam.PrimitiveType<'string'>;

    readonly suppressReversible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly suppressTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a suppression record for invitational content, either via opt-out signal or governor hold, ensuring non-coercive delivery.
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
 * Create a suppression record for invitational content, either via opt-out signal or governor hold, ensuring non-coercive delivery.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} suppressedContentId
 * @param {ActionParam.PrimitiveType<"string">} suppressId
 * @param {ActionParam.PrimitiveType<"string">} suppressReason
 * @param {ActionParam.PrimitiveType<"boolean">} [suppressReversible]
 * @param {ActionParam.PrimitiveType<"timestamp">} suppressTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface suppressInvitationalContent extends ActionDefinition<suppressInvitationalContent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'suppressInvitationalContent';
    description: 'Create a suppression record for invitational content, either via opt-out signal or governor hold, ensuring non-coercive delivery.';
    displayName: 'Suppress Invitational Content';
    modifiedEntities: {
      SuppressRecord: {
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
