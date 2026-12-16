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
    bodyText: {
      displayName: 'BodyText';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
      nullable: false;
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
    isAggregateFirst: {
      displayName: 'IsAggregateFirst';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isNonCoercive: {
      displayName: 'IsNonCoercive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isOptOutable: {
      displayName: 'IsOptOutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposedAt: {
      displayName: 'ProposedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    title: {
      displayName: 'Title';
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
   * Creates a new invitational content artifact proposed by the tomoshibi actor, validating aggregate-first, opt-outable, and non-coercive doctrine conditions.
   */
  export interface Params {
    readonly bodyText: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contentId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAggregateFirst?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isNonCoercive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isOptOutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new invitational content artifact proposed by the tomoshibi actor, validating aggregate-first, opt-outable, and non-coercive doctrine conditions.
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
 * Creates a new invitational content artifact proposed by the tomoshibi actor, validating aggregate-first, opt-outable, and non-coercive doctrine conditions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bodyText
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} contentId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAggregateFirst]
 * @param {ActionParam.PrimitiveType<"boolean">} [isNonCoercive]
 * @param {ActionParam.PrimitiveType<"boolean">} [isOptOutable]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedAt
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeInvitationalContent extends ActionDefinition<proposeInvitationalContent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeInvitationalContent';
    description: 'Creates a new invitational content artifact proposed by the tomoshibi actor, validating aggregate-first, opt-outable, and non-coercive doctrine conditions.';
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
