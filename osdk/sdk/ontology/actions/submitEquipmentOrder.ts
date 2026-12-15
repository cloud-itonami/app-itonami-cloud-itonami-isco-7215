import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitEquipmentOrder {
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
    estimatedCost: {
      displayName: 'EstimatedCost';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    itemDescription: {
      displayName: 'ItemDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderedAt: {
      displayName: 'OrderedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderStatus: {
      displayName: 'OrderStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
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
   * Submits a rigging-equipment supply order for a job site, routing through the governor policy check before approval.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedCost?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly itemDescription: ActionParam.PrimitiveType<'string'>;

    readonly orderedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly orderId: ActionParam.PrimitiveType<'string'>;

    readonly orderStatus: ActionParam.PrimitiveType<'string'>;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a rigging-equipment supply order for a job site, routing through the governor policy check before approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitEquipmentOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitEquipmentOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a rigging-equipment supply order for a job site, routing through the governor policy check before approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [estimatedCost]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} itemDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [orderedAt]
 * @param {ActionParam.PrimitiveType<"string">} orderId
 * @param {ActionParam.PrimitiveType<"string">} orderStatus
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitEquipmentOrder extends ActionDefinition<submitEquipmentOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitEquipmentOrder';
    description: 'Submits a rigging-equipment supply order for a job site, routing through the governor policy check before approval.';
    displayName: 'Submit Equipment Order';
    modifiedEntities: {
      EquipmentOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: submitEquipmentOrder.ParamsDefinition;
    rid: 'ri.action.submit-equipment-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-equipment-order';

    signatures: submitEquipmentOrder.Signatures;
  };
  apiName: 'submitEquipmentOrder';
  type: 'action';
  unsanitizedApiName: 'submit-equipment-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitEquipmentOrder: submitEquipmentOrder = {
  apiName: 'submitEquipmentOrder',
  type: 'action',
  unsanitizedApiName: 'submit-equipment-order',
  osdkMetadata: $osdkMetadata,
};
