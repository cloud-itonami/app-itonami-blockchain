import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objChainNetwork = defineObject({
  apiName: "ChainNetwork",
  displayName: "Chain Network",
  pluralDisplayName: "Chain Networks",
  description: "A registered blockchain network entry in the governance catalogue, representing a consensus layer such as Ethereum, Bitcoin, or a custom L2.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    networkName: str(),
    chainId: int(),
    genesisTimestamp: ts(),
    isTestnet: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsensusRule = defineObject({
  apiName: "ConsensusRule",
  displayName: "Consensus Rule",
  pluralDisplayName: "Consensus Rules",
  description: "A governance rule defining how consensus is achieved on a chain network, including finality guarantees and validator requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    finalityDepth: int(),
    validatorCount: int(),
    isBftBased: bool(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContractStandard = defineObject({
  apiName: "ContractStandard",
  displayName: "Contract Standard",
  pluralDisplayName: "Contract Standards",
  description: "A registered smart-contract standard such as ERC-20, BEP-20, or a custom token interface, catalogued with its maturity status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    standardId: str(),
    maturityStatus: str(),
    specificationUrl: str(),
    isDeprecated: bool(),
    deprecationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeFiProtocol = defineObject({
  apiName: "DeFiProtocol",
  displayName: "DeFi Protocol",
  pluralDisplayName: "DeFi Protocols",
  description: "A decentralized finance protocol registered in the catalogue, tracking its deployment status, TVL classification, and audit history.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    protocolName: str(),
    totalValueLocked: dbl(),
    auditScore: dbl(),
    isAudited: bool(),
    lastAuditTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBridgeConnection = defineObject({
  apiName: "BridgeConnection",
  displayName: "Bridge Connection",
  pluralDisplayName: "Bridge Connections",
  description: "A cross-chain bridge connection linking two chain networks, catalogued with its trust model and operational status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bridgeName: str(),
    sourceChainId: int(),
    targetChainId: int(),
    trustModel: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceRecord = defineObject({
  apiName: "GovernanceRecord",
  displayName: "Governance Record",
  pluralDisplayName: "Governance Records",
  description: "An immutable governance decision record — approvals, deprecations, and audit entries — that governs changes to registry objects.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    approverId: str(),
    decisionTimestamp: ts(),
    isApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkProtocolContractStandards = defineLink({
  apiName: "protocolContractStandards",
  one: {
    object: objDeFiProtocol,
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
      apiName: "adoptingProtocol",
      displayName: "adoptingProtocol",
      pluralDisplayName: "adoptingProtocol",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBridgeSourceNetwork = defineLink({
  apiName: "bridgeSourceNetwork",
  one: {
    object: objBridgeConnection,
    metadata: {
      apiName: "sourceBridges",
      displayName: "sourceBridges",
      pluralDisplayName: "sourceBridges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChainNetwork,
    metadata: {
      apiName: "bridgeConnection",
      displayName: "bridgeConnection",
      pluralDisplayName: "bridgeConnection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBridgeTargetNetwork = defineLink({
  apiName: "bridgeTargetNetwork",
  one: {
    object: objBridgeConnection,
    metadata: {
      apiName: "targetBridges",
      displayName: "targetBridges",
      pluralDisplayName: "targetBridges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChainNetwork,
    metadata: {
      apiName: "bridgeConnectionRef4",
      displayName: "bridgeConnectionRef4",
      pluralDisplayName: "bridgeConnectionRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceTargetObject = defineLink({
  apiName: "governanceTargetObject",
  one: {
    object: objGovernanceRecord,
    metadata: {
      apiName: "governanceRecords",
      displayName: "governanceRecords",
      pluralDisplayName: "governanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChainNetwork,
    metadata: {
      apiName: "governedNetwork",
      displayName: "governedNetwork",
      pluralDisplayName: "governedNetwork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "blockchainRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "blockchainRegistryGovernedRecords",
      displayName: "blockchainRegistryGovernedRecords",
      pluralDisplayName: "blockchainRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChainNetwork,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "blockchainRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "blockchainRegistryDomainItems",
      displayName: "blockchainRegistryDomainItems",
      pluralDisplayName: "blockchainRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChainNetwork,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterChainNetwork = defineCreateObjectAction({
  objectType: objChainNetwork,
  apiName: "register-chain-network",
  displayName: "Register Chain Network",
  description: "Registers a new blockchain network into the governance catalogue with its genesis timestamp, chain ID, and egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    networkName: reqStr(),
    chainId: reqInt(),
    genesisTimestamp: reqTs(),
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
  description: "Modifies the finality depth, validator count, or BFT classification of an existing consensus rule.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    finalityDepth: reqInt(),
    validatorCount: reqInt(),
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
    maturityStatus: reqStr(),
    specificationUrl: reqStr(),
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
  description: "Logs a security audit result against a DeFi protocol, updating its audit score and last audit timestamp.",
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
  description: "Approves a pending governance decision, setting the approval flag and recording the approver identity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    approverId: reqStr(),
    decisionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
