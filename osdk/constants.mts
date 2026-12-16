export const REPO_FULL_NAME = "cloud-itonami/app-itonami-blockchain" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-blockchain-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.blockchainregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiBlockchain" as const;
export const ONTOLOGY_DISPLAY_NAME = "Blockchain Governance Registry" as const;
export const ONTOLOGY_SUMMARY = "A governance-authority catalogue of blockchain networks, consensus rules, contract standards, DeFi protocols, and bridges — a registry about blockchains that records what chains have agreed to, withou" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "blockchainRegistryToRepositoryAnchor",
    "fromObject": "ChainNetwork",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "blockchainRegistryToCanonicalParent",
    "fromObject": "ChainNetwork",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/blockchain-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ChainNetwork": "entityId",
  "ConsensusRule": "entityId",
  "ContractStandard": "entityId",
  "DeFiProtocol": "entityId",
  "BridgeConnection": "entityId",
  "GovernanceRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-chain-network": {
    "objectType": "ChainNetwork",
    "primaryKey": "entityId"
  },
  "update-consensus-rule": {
    "objectType": "ConsensusRule",
    "primaryKey": "entityId"
  },
  "deprecate-contract-standard": {
    "objectType": "ContractStandard",
    "primaryKey": "entityId"
  },
  "record-protocol-audit": {
    "objectType": "DeFiProtocol",
    "primaryKey": "entityId"
  },
  "approve-governance-record": {
    "objectType": "GovernanceRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
