import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagSafetyConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    concernId: {
      displayName: 'ConcernId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    concernType: {
      displayName: 'ConcernType';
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
    reportedAt: {
      displayName: 'ReportedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reportedBy: {
      displayName: 'ReportedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resolved: {
      displayName: 'Resolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Creates a new safety concern record on a job site, triggering governor-gate review before any operational response.
   */
  export interface Params {
    readonly concernId: ActionParam.PrimitiveType<'string'>;

    readonly concernType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reportedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reportedBy: ActionParam.PrimitiveType<'string'>;

    readonly resolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severity: ActionParam.PrimitiveType<'integer'>;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new safety concern record on a job site, triggering governor-gate review before any operational response.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagSafetyConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagSafetyConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new safety concern record on a job site, triggering governor-gate review before any operational response.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} concernId
 * @param {ActionParam.PrimitiveType<"string">} concernType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [reportedAt]
 * @param {ActionParam.PrimitiveType<"string">} reportedBy
 * @param {ActionParam.PrimitiveType<"boolean">} [resolved]
 * @param {ActionParam.PrimitiveType<"integer">} severity
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagSafetyConcern extends ActionDefinition<flagSafetyConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagSafetyConcern';
    description: 'Creates a new safety concern record on a job site, triggering governor-gate review before any operational response.';
    displayName: 'Flag Safety Concern';
    modifiedEntities: {
      SafetyConcern: {
        created: true;
        modified: false;
      };
    };
    parameters: flagSafetyConcern.ParamsDefinition;
    rid: 'ri.action.flag-safety-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-safety-concern';

    signatures: flagSafetyConcern.Signatures;
  };
  apiName: 'flagSafetyConcern';
  type: 'action';
  unsanitizedApiName: 'flag-safety-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagSafetyConcern: flagSafetyConcern = {
  apiName: 'flagSafetyConcern',
  type: 'action',
  unsanitizedApiName: 'flag-safety-concern',
  osdkMetadata: $osdkMetadata,
};
