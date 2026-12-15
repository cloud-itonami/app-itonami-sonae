import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchEarlyWarning {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acknowledged: {
      displayName: 'Acknowledged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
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
    messageContent: {
      displayName: 'MessageContent';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relayChannel: {
      displayName: 'RelayChannel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetAudience: {
      displayName: 'TargetAudience';
      multiplicity: false;
      nullable: true;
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
   * Creates and dispatches an early-warning relay message to designated downstream actors and community channels.
   */
  export interface Params {
    readonly acknowledged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly messageContent: ActionParam.PrimitiveType<'string'>;

    readonly relayChannel: ActionParam.PrimitiveType<'string'>;

    readonly targetAudience?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates and dispatches an early-warning relay message to designated downstream actors and community channels.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchEarlyWarning.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchEarlyWarning.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates and dispatches an early-warning relay message to designated downstream actors and community channels.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [acknowledged]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchedAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} messageContent
 * @param {ActionParam.PrimitiveType<"string">} relayChannel
 * @param {ActionParam.PrimitiveType<"string">} [targetAudience]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchEarlyWarning extends ActionDefinition<dispatchEarlyWarning.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchEarlyWarning';
    description: 'Creates and dispatches an early-warning relay message to designated downstream actors and community channels.';
    displayName: 'Dispatch Early Warning';
    modifiedEntities: {
      EarlyWarningRelay: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchEarlyWarning.ParamsDefinition;
    rid: 'ri.action.dispatch-early-warning';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-early-warning';

    signatures: dispatchEarlyWarning.Signatures;
  };
  apiName: 'dispatchEarlyWarning';
  type: 'action';
  unsanitizedApiName: 'dispatch-early-warning';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchEarlyWarning: dispatchEarlyWarning = {
  apiName: 'dispatchEarlyWarning',
  type: 'action',
  unsanitizedApiName: 'dispatch-early-warning',
  osdkMetadata: $osdkMetadata,
};
