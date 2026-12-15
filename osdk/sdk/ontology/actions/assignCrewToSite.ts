import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignCrewToSite {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeOnSite: {
      displayName: 'ActiveOnSite';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    certificationLevel: {
      displayName: 'CertificationLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crewId: {
      displayName: 'CrewId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    crewName: {
      displayName: 'CrewName';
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
    lastSafetyTraining: {
      displayName: 'LastSafetyTraining';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    siteId: {
      displayName: 'SiteId';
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
   * Assigns a crew member to an active job site, updating their activeOnSite status and creating a scheduling work record.
   */
  export interface Params {
    readonly activeOnSite: ActionParam.PrimitiveType<'boolean'>;

    readonly certificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewId: ActionParam.PrimitiveType<'string'>;

    readonly crewName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastSafetyTraining?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a crew member to an active job site, updating their activeOnSite status and creating a scheduling work record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignCrewToSite.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignCrewToSite.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a crew member to an active job site, updating their activeOnSite status and creating a scheduling work record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} activeOnSite
 * @param {ActionParam.PrimitiveType<"string">} certificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} crewId
 * @param {ActionParam.PrimitiveType<"string">} crewName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSafetyTraining]
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignCrewToSite extends ActionDefinition<assignCrewToSite.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignCrewToSite';
    description: 'Assigns a crew member to an active job site, updating their activeOnSite status and creating a scheduling work record.';
    displayName: 'Assign Crew to Site';
    modifiedEntities: {
      CrewMember: {
        created: true;
        modified: false;
      };
    };
    parameters: assignCrewToSite.ParamsDefinition;
    rid: 'ri.action.assign-crew-to-site';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-crew-to-site';

    signatures: assignCrewToSite.Signatures;
  };
  apiName: 'assignCrewToSite';
  type: 'action';
  unsanitizedApiName: 'assign-crew-to-site';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignCrewToSite: assignCrewToSite = {
  apiName: 'assignCrewToSite',
  type: 'action',
  unsanitizedApiName: 'assign-crew-to-site',
  osdkMetadata: $osdkMetadata,
};
