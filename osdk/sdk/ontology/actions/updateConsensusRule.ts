import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateConsensusRule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    finalityDepth: {
      displayName: 'FinalityDepth';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFinal: {
      displayName: 'IsFinal';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ruleName: {
      displayName: 'RuleName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    validatorCount: {
      displayName: 'ValidatorCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Updates the finality depth, validator count, or finality status of an existing consensus rule record.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalityDepth: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinal: ActionParam.PrimitiveType<'boolean'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ruleName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validatorCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the finality depth, validator count, or finality status of an existing consensus rule record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateConsensusRule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateConsensusRule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the finality depth, validator count, or finality status of an existing consensus rule record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} finalityDepth
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isFinal
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} ruleName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [validatorCount]
 */
export interface updateConsensusRule extends ActionDefinition<updateConsensusRule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateConsensusRule';
    description: 'Updates the finality depth, validator count, or finality status of an existing consensus rule record.';
    displayName: 'Update Consensus Rule';
    modifiedEntities: {
      ConsensusRule: {
        created: true;
        modified: false;
      };
    };
    parameters: updateConsensusRule.ParamsDefinition;
    rid: 'ri.action.update-consensus-rule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-consensus-rule';

    signatures: updateConsensusRule.Signatures;
  };
  apiName: 'updateConsensusRule';
  type: 'action';
  unsanitizedApiName: 'update-consensus-rule';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateConsensusRule: updateConsensusRule = {
  apiName: 'updateConsensusRule',
  type: 'action',
  unsanitizedApiName: 'update-consensus-rule',
  osdkMetadata: $osdkMetadata,
};
