import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EvangelismGate } from './EvangelismGate.js';
import type { GovernorDecision } from './GovernorDecision.js';
import type { SuppressRecord } from './SuppressRecord.js';
import type { LeashCredential } from './LeashCredential.js';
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

export namespace InvitationalContent {
  export type PropertyKeys =
    | 'contentBody'
    | 'contentId'
    | 'contentTitle'
    | 'createdAt'
    | 'doctrineSection'
    | 'draftTimestamp'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'publicationStatus'
    | 'suppressId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authorizedContent: LeashCredential.ObjectSet;
    readonly decidedContent: GovernorDecision.ObjectSet;
    readonly gatedContent: EvangelismGate.ObjectSet;
    readonly suppressRecords: $SingleLinkAccessor<SuppressRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ContentBody'
     */
    readonly contentBody: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContentId'
     */
    readonly contentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ContentTitle'
     */
    readonly contentTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DoctrineSection'
     */
    readonly doctrineSection: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DraftTimestamp'
     */
    readonly draftTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'PublicationStatus'
     */
    readonly publicationStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuppressId'
     */
    readonly suppressId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<InvitationalContent, InvitationalContent.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InvitationalContent.Props = keyof InvitationalContent.Props,
  > = $Osdk.Instance<InvitationalContent, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InvitationalContent.Props = keyof InvitationalContent.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface InvitationalContent extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'InvitationalContent';
  primaryKeyApiName: 'contentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: InvitationalContent.ObjectSet;
    props: InvitationalContent.Props;
    linksType: InvitationalContent.Links;
    strictProps: InvitationalContent.StrictProps;
    requiredProps: 'contentId';
    apiName: 'InvitationalContent';
    description: "A proposed piece of digital witness content — the digital half of itonami's Active Evangelism Doctrine — that must pass the evangelism gate before publication.";
    displayName: 'Invitational Content';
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
      authorizedContent: $ObjectMetadata.Link<LeashCredential, true>;
      decidedContent: $ObjectMetadata.Link<GovernorDecision, true>;
      gatedContent: $ObjectMetadata.Link<EvangelismGate, true>;
      suppressRecords: $ObjectMetadata.Link<SuppressRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'contentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ContentBody'
       */
      contentBody: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContentId'
       */
      contentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContentTitle'
       */
      contentTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DoctrineSection'
       */
      doctrineSection: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DraftTimestamp'
       */
      draftTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'PublicationStatus'
       */
      publicationStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuppressId'
       */
      suppressId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.InvitationalContent';
    status: 'ACTIVE';
    titleProperty: 'contentId';
    type: 'object';
    visibility: undefined;
  };
}

export const InvitationalContent = {
  type: 'object',
  apiName: 'InvitationalContent',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'contentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.InvitationalContent',
  },
} satisfies InvitationalContent & { internalDoNotUseMetadata: { rid: string } } as InvitationalContent;
