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

export namespace LeashCredential {
  export type PropertyKeys =
    | 'actorDid'
    | 'contentId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expiryTimestamp'
    | 'governanceStatus'
    | 'leashId'
    | 'leashMinted'
    | 'leashVerified'
    | 'mintTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authorizingLeashes: $SingleLinkAccessor<InvitationalContent>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorDid'
     */
    readonly actorDid: $PropType['string'] | undefined;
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
     *   display name: 'ExpiryTimestamp'
     */
    readonly expiryTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LeashId'
     */
    readonly leashId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LeashMinted'
     */
    readonly leashMinted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LeashVerified'
     */
    readonly leashVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MintTimestamp'
     */
    readonly mintTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LeashCredential, LeashCredential.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LeashCredential.Props = keyof LeashCredential.Props,
  > = $Osdk.Instance<LeashCredential, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LeashCredential.Props = keyof LeashCredential.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LeashCredential extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LeashCredential';
  primaryKeyApiName: 'leashId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LeashCredential.ObjectSet;
    props: LeashCredential.Props;
    linksType: LeashCredential.Links;
    strictProps: LeashCredential.StrictProps;
    requiredProps: 'leashId';
    apiName: 'LeashCredential';
    description: 'A cryptographic leash credential used by the tomoshibi actor to attest its authority for publishing gated invitational content, signed via attest_sign and verified via verify_leash';
    displayName: 'Leash Credential';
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
      authorizingLeashes: $ObjectMetadata.Link<InvitationalContent, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'leashId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorDid'
       */
      actorDid: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExpiryTimestamp'
       */
      expiryTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LeashId'
       */
      leashId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LeashMinted'
       */
      leashMinted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LeashVerified'
       */
      leashVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MintTimestamp'
       */
      mintTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.LeashCredential';
    status: 'ACTIVE';
    titleProperty: 'leashId';
    type: 'object';
    visibility: undefined;
  };
}

export const LeashCredential = {
  type: 'object',
  apiName: 'LeashCredential',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'leashId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LeashCredential',
  },
} satisfies LeashCredential & { internalDoNotUseMetadata: { rid: string } } as LeashCredential;
