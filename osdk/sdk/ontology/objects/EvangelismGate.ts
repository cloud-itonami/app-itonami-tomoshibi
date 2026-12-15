import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { InvitationalContent } from './InvitationalContent.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace EvangelismGate {
  export type PropertyKeys =
    | 'aggregateFirstEnforced'
    | 'contentId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'gateId'
    | 'governanceStatus'
    | 'lastScanTimestamp'
    | 'nonCoerciveVerified'
    | 'optOutRespected'
    | 'scannerVersion'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly gateEvaluations: $SingleLinkAccessor<InvitationalContent>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AggregateFirstEnforced'
     */
    readonly aggregateFirstEnforced: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContentId'
     */
    readonly contentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GateId'
     */
    readonly gateId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastScanTimestamp'
     */
    readonly lastScanTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NonCoerciveVerified'
     */
    readonly nonCoerciveVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OptOutRespected'
     */
    readonly optOutRespected: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScannerVersion'
     */
    readonly scannerVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EvangelismGate, EvangelismGate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EvangelismGate.Props = keyof EvangelismGate.Props,
  > = $Osdk.Instance<EvangelismGate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EvangelismGate.Props = keyof EvangelismGate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EvangelismGate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EvangelismGate';
  primaryKeyApiName: 'gateId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EvangelismGate.ObjectSet;
    props: EvangelismGate.Props;
    linksType: EvangelismGate.Links;
    strictProps: EvangelismGate.StrictProps;
    requiredProps: 'gateId';
    apiName: 'EvangelismGate';
    description: 'A kotodama.organism.sensors.evangelism-gate carve-out scanner instance that evaluates whether proposed invitational content satisfies the Active Evangelism Doctrine conditions (agg';
    displayName: 'Evangelism Gate';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      gateEvaluations: $ObjectMetadata.Link<InvitationalContent, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'gateId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AggregateFirstEnforced'
       */
      aggregateFirstEnforced: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContentId'
       */
      contentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateId'
       */
      gateId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastScanTimestamp'
       */
      lastScanTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NonCoerciveVerified'
       */
      nonCoerciveVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OptOutRespected'
       */
      optOutRespected: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScannerVersion'
       */
      scannerVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.EvangelismGate';
    status: 'ACTIVE';
    titleProperty: 'gateId';
    type: 'object';
    visibility: undefined;
  };
}

export const EvangelismGate = {
  type: 'object',
  apiName: 'EvangelismGate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'gateId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EvangelismGate',
  },
} satisfies EvangelismGate & { internalDoNotUseMetadata: { rid: string } } as EvangelismGate;
