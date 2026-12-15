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

export namespace SuppressRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'suppressedContentId'
    | 'suppressId'
    | 'suppressReason'
    | 'suppressReversible'
    | 'suppressTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly suppressedContent: InvitationalContent.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuppressedContentId'
     */
    readonly suppressedContentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuppressId'
     */
    readonly suppressId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SuppressReason'
     */
    readonly suppressReason: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuppressReversible'
     */
    readonly suppressReversible: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuppressTimestamp'
     */
    readonly suppressTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SuppressRecord, SuppressRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SuppressRecord.Props = keyof SuppressRecord.Props,
  > = $Osdk.Instance<SuppressRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SuppressRecord.Props = keyof SuppressRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SuppressRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SuppressRecord';
  primaryKeyApiName: 'suppressId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SuppressRecord.ObjectSet;
    props: SuppressRecord.Props;
    linksType: SuppressRecord.Links;
    strictProps: SuppressRecord.StrictProps;
    requiredProps: 'suppressId';
    apiName: 'SuppressRecord';
    description: 'A record of content that has been suppressed from publication, either by the suppress module or by an opt-out signal, ensuring non-coercive delivery per the Active Evangelism Doctr';
    displayName: 'Suppress Record';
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
      suppressedContent: $ObjectMetadata.Link<InvitationalContent, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'suppressId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuppressedContentId'
       */
      suppressedContentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuppressId'
       */
      suppressId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuppressReason'
       */
      suppressReason: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuppressReversible'
       */
      suppressReversible: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuppressTimestamp'
       */
      suppressTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.SuppressRecord';
    status: 'ACTIVE';
    titleProperty: 'suppressId';
    type: 'object';
    visibility: undefined;
  };
}

export const SuppressRecord = {
  type: 'object',
  apiName: 'SuppressRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'suppressId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SuppressRecord',
  },
} satisfies SuppressRecord & { internalDoNotUseMetadata: { rid: string } } as SuppressRecord;
