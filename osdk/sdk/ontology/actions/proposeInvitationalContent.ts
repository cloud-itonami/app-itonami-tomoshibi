import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeInvitationalContent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contentBody: {
      displayName: 'ContentBody';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contentId: {
      displayName: 'ContentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contentTitle: {
      displayName: 'ContentTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    doctrineSection: {
      displayName: 'DoctrineSection';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    draftTimestamp: {
      displayName: 'DraftTimestamp';
      multiplicity: false;
      nullable: true;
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
    publicationStatus: {
      displayName: 'PublicationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    suppressId: {
      displayName: 'SuppressId';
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
   * Create a new invitational content artifact in draft status, initiating the evangelism gate evaluation pipeline.
   */
  export interface Params {
    readonly contentBody: ActionParam.PrimitiveType<'string'>;

    readonly contentId: ActionParam.PrimitiveType<'string'>;

    readonly contentTitle: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly doctrineSection: ActionParam.PrimitiveType<'string'>;

    readonly draftTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly publicationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly suppressId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new invitational content artifact in draft status, initiating the evangelism gate evaluation pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeInvitationalContent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeInvitationalContent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new invitational content artifact in draft status, initiating the evangelism gate evaluation pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contentBody
 * @param {ActionParam.PrimitiveType<"string">} contentId
 * @param {ActionParam.PrimitiveType<"string">} contentTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} doctrineSection
 * @param {ActionParam.PrimitiveType<"timestamp">} [draftTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [publicationStatus]
 * @param {ActionParam.PrimitiveType<"string">} [suppressId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeInvitationalContent extends ActionDefinition<proposeInvitationalContent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeInvitationalContent';
    description: 'Create a new invitational content artifact in draft status, initiating the evangelism gate evaluation pipeline.';
    displayName: 'Propose Invitational Content';
    modifiedEntities: {
      InvitationalContent: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeInvitationalContent.ParamsDefinition;
    rid: 'ri.action.propose-invitational-content';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-invitational-content';

    signatures: proposeInvitationalContent.Signatures;
  };
  apiName: 'proposeInvitationalContent';
  type: 'action';
  unsanitizedApiName: 'propose-invitational-content';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeInvitationalContent: proposeInvitationalContent = {
  apiName: 'proposeInvitationalContent',
  type: 'action',
  unsanitizedApiName: 'propose-invitational-content',
  osdkMetadata: $osdkMetadata,
};
