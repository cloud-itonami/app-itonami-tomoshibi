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

export namespace SuppressionRecord {
  export type PropertyKeys =
    | 'affectedRecipientCount'
    | 'canonicalTargetId'
    | 'contentId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPermanent'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'suppressedAt'
    | 'suppressionId'
    | 'suppressionReason'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly suppressedContent: $SingleLinkAccessor<InvitationalContent>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AffectedRecipientCount'
     */
    readonly affectedRecipientCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPermanent'
     */
    readonly isPermanent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuppressedAt'
     */
    readonly suppressedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuppressionId'
     */
    readonly suppressionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SuppressionReason'
     */
    readonly suppressionReason: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SuppressionRecord, SuppressionRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SuppressionRecord.Props = keyof SuppressionRecord.Props,
  > = $Osdk.Instance<SuppressionRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SuppressionRecord.Props = keyof SuppressionRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SuppressionRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SuppressionRecord';
  primaryKeyApiName: 'suppressionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SuppressionRecord.ObjectSet;
    props: SuppressionRecord.Props;
    linksType: SuppressionRecord.Links;
    strictProps: SuppressionRecord.StrictProps;
    requiredProps: 'suppressionId';
    apiName: 'SuppressionRecord';
    description: 'A record of invitational content that was suppressed before or after publication, enforcing opt-out and doctrine compliance.';
    displayName: 'Suppression Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      suppressedContent: $ObjectMetadata.Link<InvitationalContent, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'suppressionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AffectedRecipientCount'
       */
      affectedRecipientCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPermanent'
       */
      isPermanent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuppressedAt'
       */
      suppressedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuppressionId'
       */
      suppressionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuppressionReason'
       */
      suppressionReason: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SuppressionRecord';
    status: 'ACTIVE';
    titleProperty: 'suppressionId';
    type: 'object';
    visibility: undefined;
  };
}

export const SuppressionRecord = {
  type: 'object',
  apiName: 'SuppressionRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'suppressionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SuppressionRecord',
  },
} satisfies SuppressionRecord & { internalDoNotUseMetadata: { rid: string } } as SuppressionRecord;
