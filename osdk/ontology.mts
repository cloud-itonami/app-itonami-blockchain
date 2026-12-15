import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-blockchain under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objChainNetwork = defineObject({
  apiName: "ChainNetwork",
  displayName: "Chain Network",
  pluralDisplayName: "Chain Networks",
  description: "A registered blockchain network entry in the governance catalogue, representing a distinct distributed ledger with its own consensus and governance model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    networkName: str(),
    chainId: int(),
    isMainnet: bool(),
    genesisTimestamp: ts(),
    governanceModel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsensusRule = defineObject({
  apiName: "ConsensusRule",
  displayName: "Consensus Rule",
  pluralDisplayName: "Consensus Rules",
  description: "A documented consensus mechanism or rule adopted by a chain network, including finality guarantees and validator requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    finalityDepth: int(),
    isFinal: bool(),
    validatorCount: int(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContractStandard = defineObject({
  apiName: "ContractStandard",
  displayName: "Contract Standard",
  pluralDisplayName: "Contract Standards",
  description: "A registered smart-contract standard or token specification (e.g., ERC-20, BEP-20) catalogued for interoperability tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    standardId: str(),
    specVersion: str(),
    isDeprecated: bool(),
    proposalDate: ts(),
    implementationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeFiProtocol = defineObject({
  apiName: "DeFiProtocol",
  displayName: "DeFi Protocol",
  pluralDisplayName: "DeFi Protocols",
  description: "A decentralized finance protocol entry in the registry, tracking governance status, audit history, and protocol composition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    protocolName: str(),
    totalValueLocked: dbl(),
    auditScore: dbl(),
    isAudited: bool(),
    lastAuditDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBridgeConnection = defineObject({
  apiName: "BridgeConnection",
  displayName: "Bridge Connection",
  pluralDisplayName: "Bridge Connections",
  description: "A cross-chain bridge entry cataloguing interoperability pathways between distinct blockchain networks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bridgeName: str(),
    sourceChainId: int(),
    targetChainId: int(),
    isOperational: bool(),
    securityModel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceRecord = defineObject({
  apiName: "GovernanceRecord",
  displayName: "Governance Record",
  pluralDisplayName: "Governance Records",
  description: "An AT Protocol PDS record capturing a governance decision, proposal, or amendment affecting the blockchain registry entries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalTitle: str(),
    decisionStatus: str(),
    voteCount: int(),
    effectiveDate: ts(),
    pdsRecordUri: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkNetworkConsensusRules = defineLink({
  apiName: "networkConsensusRules",
  one: {
    object: objChainNetwork,
    metadata: {
      apiName: "consensusRules",
      displayName: "consensusRules",
      pluralDisplayName: "consensusRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsensusRule,
    metadata: {
      apiName: "governingNetwork",
      displayName: "governingNetwork",
      pluralDisplayName: "governingNetwork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNetworkContractStandards = defineLink({
  apiName: "networkContractStandards",
  one: {
    object: objChainNetwork,
    metadata: {
      apiName: "contractStandards",
      displayName: "contractStandards",
      pluralDisplayName: "contractStandards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContractStandard,
    metadata: {
      apiName: "hostNetwork",
      displayName: "hostNetwork",
      pluralDisplayName: "hostNetwork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProtocolBridgeConnections = defineLink({
  apiName: "protocolBridgeConnections",
  one: {
    object: objDeFiProtocol,
    metadata: {
      apiName: "bridgeConnections",
      displayName: "bridgeConnections",
      pluralDisplayName: "bridgeConnections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBridgeConnection,
    metadata: {
      apiName: "supportedProtocol",
      displayName: "supportedProtocol",
      pluralDisplayName: "supportedProtocol",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceNetworkRecords = defineLink({
  apiName: "governanceNetworkRecords",
  one: {
    object: objGovernanceRecord,
    metadata: {
      apiName: "governedNetworks",
      displayName: "governedNetworks",
      pluralDisplayName: "governedNetworks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChainNetwork,
    metadata: {
      apiName: "governingRecord",
      displayName: "governingRecord",
      pluralDisplayName: "governingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBridgeTargetNetworks = defineLink({
  apiName: "bridgeTargetNetworks",
  one: {
    object: objBridgeConnection,
    metadata: {
      apiName: "targetNetworks",
      displayName: "targetNetworks",
      pluralDisplayName: "targetNetworks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChainNetwork,
    metadata: {
      apiName: "originatingBridge",
      displayName: "originatingBridge",
      pluralDisplayName: "originatingBridge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterChainNetwork = defineCreateObjectAction({
  objectType: objChainNetwork,
  apiName: "register-chain-network",
  displayName: "Register Chain Network",
  description: "Registers a new blockchain network entry in the governance catalogue with its consensus and governance metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    networkName: reqStr(),
    chainId: reqInt(),
    isMainnet: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateConsensusRule = defineCreateObjectAction({
  objectType: objConsensusRule,
  apiName: "update-consensus-rule",
  displayName: "Update Consensus Rule",
  description: "Updates the finality depth, validator count, or finality status of an existing consensus rule record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    finalityDepth: reqInt(),
    isFinal: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeprecateContractStandard = defineCreateObjectAction({
  objectType: objContractStandard,
  apiName: "deprecate-contract-standard",
  displayName: "Deprecate Contract Standard",
  description: "Marks a contract standard as deprecated and records the deprecation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    standardId: reqStr(),
    specVersion: reqStr(),
    isDeprecated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordProtocolAudit = defineCreateObjectAction({
  objectType: objDeFiProtocol,
  apiName: "record-protocol-audit",
  displayName: "Record Protocol Audit",
  description: "Logs a new security audit result for a DeFi protocol, updating the audit score and last audit date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    protocolName: reqStr(),
    totalValueLocked: reqDbl(),
    auditScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernanceRecord = defineCreateObjectAction({
  objectType: objGovernanceRecord,
  apiName: "approve-governance-record",
  displayName: "Approve Governance Record",
  description: "Approves a pending governance record, setting its decision status and recording the effective date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalTitle: reqStr(),
    decisionStatus: reqStr(),
    voteCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
