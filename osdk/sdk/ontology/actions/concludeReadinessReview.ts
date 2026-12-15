import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace concludeReadinessReview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionItemsOpen: {
      displayName: 'ActionItemsOpen';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    concludedAt: {
      displayName: 'ConcludedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    overallReadiness: {
      displayName: 'OverallReadiness';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewPeriod: {
      displayName: 'ReviewPeriod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sitesReviewed: {
      displayName: 'SitesReviewed';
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
   * Finalizes a periodic readiness review, setting the overall readiness assessment and tallying open action items.
   */
  export interface Params {
    readonly actionItemsOpen?: ActionParam.PrimitiveType<'integer'> | null;

    readonly concludedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly overallReadiness: ActionParam.PrimitiveType<'string'>;

    readonly reviewPeriod: ActionParam.PrimitiveType<'string'>;

    readonly sitesReviewed: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes a periodic readiness review, setting the overall readiness assessment and tallying open action items.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: concludeReadinessReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<concludeReadinessReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes a periodic readiness review, setting the overall readiness assessment and tallying open action items.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [actionItemsOpen]
 * @param {ActionParam.PrimitiveType<"timestamp">} [concludedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} overallReadiness
 * @param {ActionParam.PrimitiveType<"string">} reviewPeriod
 * @param {ActionParam.PrimitiveType<"integer">} sitesReviewed
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface concludeReadinessReview extends ActionDefinition<concludeReadinessReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'concludeReadinessReview';
    description: 'Finalizes a periodic readiness review, setting the overall readiness assessment and tallying open action items.';
    displayName: 'Conclude Readiness Review';
    modifiedEntities: {
      SonaeReadinessReview: {
        created: true;
        modified: false;
      };
    };
    parameters: concludeReadinessReview.ParamsDefinition;
    rid: 'ri.action.conclude-readiness-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conclude-readiness-review';

    signatures: concludeReadinessReview.Signatures;
  };
  apiName: 'concludeReadinessReview';
  type: 'action';
  unsanitizedApiName: 'conclude-readiness-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const concludeReadinessReview: concludeReadinessReview = {
  apiName: 'concludeReadinessReview',
  type: 'action',
  unsanitizedApiName: 'conclude-readiness-review',
  osdkMetadata: $osdkMetadata,
};
