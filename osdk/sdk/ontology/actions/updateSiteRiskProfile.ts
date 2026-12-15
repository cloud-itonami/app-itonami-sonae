import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateSiteRiskProfile {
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
    lastAssessment: {
      displayName: 'LastAssessment';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    latitude: {
      displayName: 'Latitude';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    longitude: {
      displayName: 'Longitude';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    populationDensity: {
      displayName: 'PopulationDensity';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    siteName: {
      displayName: 'SiteName';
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
   * Updates the risk assessment for a geographic site, recalculating aggregate risk level and population exposure metrics.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastAssessment?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly latitude: ActionParam.PrimitiveType<'double'>;

    readonly longitude: ActionParam.PrimitiveType<'double'>;

    readonly populationDensity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly riskLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly siteName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the risk assessment for a geographic site, recalculating aggregate risk level and population exposure metrics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateSiteRiskProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateSiteRiskProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the risk assessment for a geographic site, recalculating aggregate risk level and population exposure metrics.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAssessment]
 * @param {ActionParam.PrimitiveType<"double">} latitude
 * @param {ActionParam.PrimitiveType<"double">} longitude
 * @param {ActionParam.PrimitiveType<"integer">} [populationDensity]
 * @param {ActionParam.PrimitiveType<"string">} [riskLevel]
 * @param {ActionParam.PrimitiveType<"string">} siteName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateSiteRiskProfile extends ActionDefinition<updateSiteRiskProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateSiteRiskProfile';
    description: 'Updates the risk assessment for a geographic site, recalculating aggregate risk level and population exposure metrics.';
    displayName: 'Update Site Risk Profile';
    modifiedEntities: {
      SiteRiskProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: updateSiteRiskProfile.ParamsDefinition;
    rid: 'ri.action.update-site-risk-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-site-risk-profile';

    signatures: updateSiteRiskProfile.Signatures;
  };
  apiName: 'updateSiteRiskProfile';
  type: 'action';
  unsanitizedApiName: 'update-site-risk-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateSiteRiskProfile: updateSiteRiskProfile = {
  apiName: 'updateSiteRiskProfile',
  type: 'action',
  unsanitizedApiName: 'update-site-risk-profile',
  osdkMetadata: $osdkMetadata,
};
