<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-blockchain — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-blockchain-v1`
- **Display Name**: Blockchain Governance Registry
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `blockchainRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `blockchainRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ChainNetwork` (PK: `entityId`) — A registered blockchain network entry in the governance catalogue, representing a consensus layer such as Ethereum, Bitcoin, or a custom L2.
- `ConsensusRule` (PK: `entityId`) — A governance rule defining how consensus is achieved on a chain network, including finality guarantees and validator requirements.
- `ContractStandard` (PK: `entityId`) — A registered smart-contract standard such as ERC-20, BEP-20, or a custom token interface, catalogued with its maturity status.
- `DeFiProtocol` (PK: `entityId`) — A decentralized finance protocol registered in the catalogue, tracking its deployment status, TVL classification, and audit history.
- `BridgeConnection` (PK: `entityId`) — A cross-chain bridge connection linking two chain networks, catalogued with its trust model and operational status.
- `GovernanceRecord` (PK: `entityId`) — An immutable governance decision record — approvals, deprecations, and audit entries — that governs changes to registry objects.
