import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordProtocolAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditScore: {
      displayName: 'AuditScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAudited: {
      displayName: 'IsAudited';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastAuditTimestamp: {
      displayName: 'LastAuditTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    protocolName: {
      displayName: 'ProtocolName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalValueLocked: {
      displayName: 'TotalValueLocked';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Logs a security audit result against a DeFi protocol, updating its audit score and last audit timestamp.
   */
  export interface Params {
    readonly auditScore: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAudited?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAuditTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly protocolName: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalValueLocked: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a security audit result against a DeFi protocol, updating its audit score and last audit timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordProtocolAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordProtocolAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a security audit result against a DeFi protocol, updating its audit score and last audit timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} auditScore
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAudited]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAuditTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} protocolName
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} totalValueLocked
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordProtocolAudit extends ActionDefinition<recordProtocolAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordProtocolAudit';
    description: 'Logs a security audit result against a DeFi protocol, updating its audit score and last audit timestamp.';
    displayName: 'Record Protocol Audit';
    modifiedEntities: {
      DeFiProtocol: {
        created: true;
        modified: false;
      };
    };
    parameters: recordProtocolAudit.ParamsDefinition;
    rid: 'ri.action.record-protocol-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-protocol-audit';

    signatures: recordProtocolAudit.Signatures;
  };
  apiName: 'recordProtocolAudit';
  type: 'action';
  unsanitizedApiName: 'record-protocol-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordProtocolAudit: recordProtocolAudit = {
  apiName: 'recordProtocolAudit',
  type: 'action',
  unsanitizedApiName: 'record-protocol-audit',
  osdkMetadata: $osdkMetadata,
};
