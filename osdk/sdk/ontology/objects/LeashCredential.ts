import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GovernorDecision } from './GovernorDecision.js';
import type { PublicationRecord } from './PublicationRecord.js';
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
    | 'canonicalTargetId'
    | 'createdAt'
    | 'credentialId'
    | 'credentialScope'
    | 'decisionId'
    | 'egressPermitted'
    | 'executionMode'
    | 'expiresAt'
    | 'governanceStatus'
    | 'isRevoked'
    | 'mintedAt'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authorizedPublications: PublicationRecord.ObjectSet;
    readonly mintingDecision: $SingleLinkAccessor<GovernorDecision>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CredentialId'
     */
    readonly credentialId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CredentialScope'
     */
    readonly credentialScope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'] | undefined;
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
     *   display name: 'ExpiresAt'
     */
    readonly expiresAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsRevoked'
     */
    readonly isRevoked: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MintedAt'
     */
    readonly mintedAt: $PropType['timestamp'] | undefined;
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
  primaryKeyApiName: 'credentialId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LeashCredential.ObjectSet;
    props: LeashCredential.Props;
    linksType: LeashCredential.Links;
    strictProps: LeashCredential.StrictProps;
    requiredProps: 'credentialId';
    apiName: 'LeashCredential';
    description: 'A minted credential that binds a governor decision to a specific invitational content artifact for controlled publication.';
    displayName: 'Leash Credential';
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
      authorizedPublications: $ObjectMetadata.Link<PublicationRecord, true>;
      mintingDecision: $ObjectMetadata.Link<GovernorDecision, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'credentialId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CredentialId'
       */
      credentialId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CredentialScope'
       */
      credentialScope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExpiresAt'
       */
      expiresAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsRevoked'
       */
      isRevoked: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MintedAt'
       */
      mintedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    titleProperty: 'credentialId';
    type: 'object';
    visibility: undefined;
  };
}

export const LeashCredential = {
  type: 'object',
  apiName: 'LeashCredential',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'credentialId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LeashCredential',
  },
} satisfies LeashCredential & { internalDoNotUseMetadata: { rid: string } } as LeashCredential;
