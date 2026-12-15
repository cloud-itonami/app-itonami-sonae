import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductPreparednessDrill {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestedBy: {
      displayName: 'AttestedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    conductedAt: {
      displayName: 'ConductedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    drillName: {
      displayName: 'DrillName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    outcome: {
      displayName: 'Outcome';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    participatingUnits: {
      displayName: 'ParticipatingUnits';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Records the completion of a preparedness drill exercise and generates an attestation with outcome classification.
   */
  export interface Params {
    readonly attestedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly conductedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly drillName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly outcome?: ActionParam.PrimitiveType<'string'> | null;

    readonly participatingUnits: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the completion of a preparedness drill exercise and generates an attestation with outcome classification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductPreparednessDrill.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductPreparednessDrill.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the completion of a preparedness drill exercise and generates an attestation with outcome classification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [attestedBy]
 * @param {ActionParam.PrimitiveType<"timestamp">} conductedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} drillName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [outcome]
 * @param {ActionParam.PrimitiveType<"integer">} participatingUnits
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductPreparednessDrill extends ActionDefinition<conductPreparednessDrill.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductPreparednessDrill';
    description: 'Records the completion of a preparedness drill exercise and generates an attestation with outcome classification.';
    displayName: 'Conduct Preparedness Drill';
    modifiedEntities: {
      DrillAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: conductPreparednessDrill.ParamsDefinition;
    rid: 'ri.action.conduct-preparedness-drill';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-preparedness-drill';

    signatures: conductPreparednessDrill.Signatures;
  };
  apiName: 'conductPreparednessDrill';
  type: 'action';
  unsanitizedApiName: 'conduct-preparedness-drill';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductPreparednessDrill: conductPreparednessDrill = {
  apiName: 'conductPreparednessDrill',
  type: 'action',
  unsanitizedApiName: 'conduct-preparedness-drill',
  osdkMetadata: $osdkMetadata,
};
