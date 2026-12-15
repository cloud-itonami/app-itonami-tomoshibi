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
    aggregateFirstEnforced: {
      displayName: 'AggregateFirstEnforced';
      multiplicity: false;
      nullable: false;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastScanTimestamp: {
      displayName: 'LastScanTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    nonCoerciveVerified: {
      displayName: 'NonCoerciveVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    optOutRespected: {
      displayName: 'OptOutRespected';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    scannerVersion: {
      displayName: 'ScannerVersion';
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
   * Run the kotodama evangelism-gate scanner against a proposed invitational content artifact and record the gate evaluation result.
   */
  export interface Params {
    readonly aggregateFirstEnforced: ActionParam.PrimitiveType<'boolean'>;

    readonly contentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastScanTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly nonCoerciveVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly optOutRespected: ActionParam.PrimitiveType<'boolean'>;

    readonly scannerVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the kotodama evangelism-gate scanner against a proposed invitational content artifact and record the gate evaluation result.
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
 * Run the kotodama evangelism-gate scanner against a proposed invitational content artifact and record the gate evaluation result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} aggregateFirstEnforced
 * @param {ActionParam.PrimitiveType<"string">} [contentId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastScanTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [nonCoerciveVerified]
 * @param {ActionParam.PrimitiveType<"boolean">} optOutRespected
 * @param {ActionParam.PrimitiveType<"string">} scannerVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateEvangelismGate extends ActionDefinition<evaluateEvangelismGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateEvangelismGate';
    description: 'Run the kotodama evangelism-gate scanner against a proposed invitational content artifact and record the gate evaluation result.';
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
