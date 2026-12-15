import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ConsensusRule } from './ConsensusRule.js';
import type { ContractStandard } from './ContractStandard.js';
import type { GovernanceRecord } from './GovernanceRecord.js';
import type { BridgeConnection } from './BridgeConnection.js';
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

export namespace ChainNetwork {
  export type PropertyKeys =
    | 'chainId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'genesisTimestamp'
    | 'governanceModel'
    | 'governanceStatus'
    | 'isMainnet'
    | 'networkName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly consensusRules: ConsensusRule.ObjectSet;
    readonly contractStandards: ContractStandard.ObjectSet;
    readonly governingRecord: $SingleLinkAccessor<GovernanceRecord>;
    readonly originatingBridge: $SingleLinkAccessor<BridgeConnection>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChainId'
     */
    readonly chainId: $PropType['integer'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GenesisTimestamp'
     */
    readonly genesisTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceModel'
     */
    readonly governanceModel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsMainnet'
     */
    readonly isMainnet: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NetworkName'
     */
    readonly networkName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ChainNetwork, ChainNetwork.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChainNetwork.Props = keyof ChainNetwork.Props,
  > = $Osdk.Instance<ChainNetwork, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChainNetwork.Props = keyof ChainNetwork.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ChainNetwork extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ChainNetwork';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ChainNetwork.ObjectSet;
    props: ChainNetwork.Props;
    linksType: ChainNetwork.Links;
    strictProps: ChainNetwork.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ChainNetwork';
    description: 'A registered blockchain network entry in the governance catalogue, representing a distinct distributed ledger with its own consensus and governance model.';
    displayName: 'Chain Network';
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
      consensusRules: $ObjectMetadata.Link<ConsensusRule, true>;
      contractStandards: $ObjectMetadata.Link<ContractStandard, true>;
      governingRecord: $ObjectMetadata.Link<GovernanceRecord, false>;
      originatingBridge: $ObjectMetadata.Link<BridgeConnection, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChainId'
       */
      chainId: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GenesisTimestamp'
       */
      genesisTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceModel'
       */
      governanceModel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsMainnet'
       */
      isMainnet: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NetworkName'
       */
      networkName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ChainNetwork';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ChainNetwork = {
  type: 'object',
  apiName: 'ChainNetwork',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ChainNetwork',
  },
} satisfies ChainNetwork & { internalDoNotUseMetadata: { rid: string } } as ChainNetwork;
