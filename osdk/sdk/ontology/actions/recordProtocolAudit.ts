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
    lastAuditDate: {
      displayName: 'LastAuditDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    protocolName: {
      displayName: 'ProtocolName';
      multiplicity: false;
      nullable: false;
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
   * Logs a new security audit result for a DeFi protocol, updating the audit score and last audit date.
   */
  export interface Params {
    readonly auditScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAudited?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAuditDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly protocolName: ActionParam.PrimitiveType<'string'>;

    readonly totalValueLocked: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a new security audit result for a DeFi protocol, updating the audit score and last audit date.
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
 * Logs a new security audit result for a DeFi protocol, updating the audit score and last audit date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} auditScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAudited]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAuditDate]
 * @param {ActionParam.PrimitiveType<"string">} protocolName
 * @param {ActionParam.PrimitiveType<"double">} totalValueLocked
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordProtocolAudit extends ActionDefinition<recordProtocolAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordProtocolAudit';
    description: 'Logs a new security audit result for a DeFi protocol, updating the audit score and last audit date.';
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
