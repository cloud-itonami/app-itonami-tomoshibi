import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateEvangelismGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aggregateThreshold: {
      displayName: 'AggregateThreshold';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    coercionCheckPassed: {
      displayName: 'CoercionCheckPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateStatus: {
      displayName: 'GateStatus';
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
    lastEvaluatedAt: {
      displayName: 'LastEvaluatedAt';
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
    targetListCheckPassed: {
      displayName: 'TargetListCheckPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Runs the kotodama.organism.sensors.evangelism-gate scanner against a proposed invitational content artifact and updates gate status.
   */
  export interface Params {
    readonly aggregateThreshold: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly coercionCheckPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly contentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly gateStatus: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastEvaluatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetListCheckPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the kotodama.organism.sensors.evangelism-gate scanner against a proposed invitational content artifact and updates gate status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateEvangelismGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateEvangelismGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the kotodama.organism.sensors.evangelism-gate scanner against a proposed invitational content artifact and updates gate status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} aggregateThreshold
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"boolean">} [coercionCheckPassed]
 * @param {ActionParam.PrimitiveType<"string">} [contentId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"string">} gateStatus
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastEvaluatedAt
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [targetListCheckPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateEvangelismGate extends ActionDefinition<evaluateEvangelismGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateEvangelismGate';
    description: 'Runs the kotodama.organism.sensors.evangelism-gate scanner against a proposed invitational content artifact and updates gate status.';
    displayName: 'Evaluate Evangelism Gate';
    modifiedEntities: {
      EvangelismGate: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateEvangelismGate.ParamsDefinition;
    rid: 'ri.action.evaluate-evangelism-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-evangelism-gate';

    signatures: evaluateEvangelismGate.Signatures;
  };
  apiName: 'evaluateEvangelismGate';
  type: 'action';
  unsanitizedApiName: 'evaluate-evangelism-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateEvangelismGate: evaluateEvangelismGate = {
  apiName: 'evaluateEvangelismGate',
  type: 'action',
  unsanitizedApiName: 'evaluate-evangelism-gate',
  osdkMetadata: $osdkMetadata,
};
