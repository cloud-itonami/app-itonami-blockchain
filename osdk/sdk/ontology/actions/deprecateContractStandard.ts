import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deprecateContractStandard {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    implementationCount: {
      displayName: 'ImplementationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    isDeprecated: {
      displayName: 'IsDeprecated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    proposalDate: {
      displayName: 'ProposalDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    specVersion: {
      displayName: 'SpecVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    standardId: {
      displayName: 'StandardId';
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
  };

  /**
   * Marks a contract standard as deprecated and records the deprecation timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly implementationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly isDeprecated: ActionParam.PrimitiveType<'boolean'>;

    readonly proposalDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly specVersion: ActionParam.PrimitiveType<'string'>;

    readonly standardId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a contract standard as deprecated and records the deprecation timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deprecateContractStandard.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deprecateContractStandard.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a contract standard as deprecated and records the deprecation timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [implementationCount]
 * @param {ActionParam.PrimitiveType<"boolean">} isDeprecated
 * @param {ActionParam.PrimitiveType<"timestamp">} [proposalDate]
 * @param {ActionParam.PrimitiveType<"string">} specVersion
 * @param {ActionParam.PrimitiveType<"string">} standardId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deprecateContractStandard extends ActionDefinition<deprecateContractStandard.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deprecateContractStandard';
    description: 'Marks a contract standard as deprecated and records the deprecation timestamp.';
    displayName: 'Deprecate Contract Standard';
    modifiedEntities: {
      ContractStandard: {
        created: true;
        modified: false;
      };
    };
    parameters: deprecateContractStandard.ParamsDefinition;
    rid: 'ri.action.deprecate-contract-standard';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deprecate-contract-standard';

    signatures: deprecateContractStandard.Signatures;
  };
  apiName: 'deprecateContractStandard';
  type: 'action';
  unsanitizedApiName: 'deprecate-contract-standard';
  osdkMetadata: typeof $osdkMetadata;
}

export const deprecateContractStandard: deprecateContractStandard = {
  apiName: 'deprecateContractStandard',
  type: 'action',
  unsanitizedApiName: 'deprecate-contract-standard',
  osdkMetadata: $osdkMetadata,
};
