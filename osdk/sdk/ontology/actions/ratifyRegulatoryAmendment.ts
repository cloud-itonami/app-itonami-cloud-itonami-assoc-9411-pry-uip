import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ratifyRegulatoryAmendment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amendmentId: {
      displayName: 'AmendmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    amendmentText: {
      displayName: 'AmendmentText';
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
    isRatified: {
      displayName: 'IsRatified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposedDate: {
      displayName: 'ProposedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ratifiedDate: {
      displayName: 'RatifiedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ruleId: {
      displayName: 'RuleId';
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
    voteCount: {
      displayName: 'VoteCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Ratifies a proposed amendment to an existing industry rule following assembly vote.
   */
  export interface Params {
    readonly amendmentId: ActionParam.PrimitiveType<'string'>;

    readonly amendmentText: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRatified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly ratifiedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly ruleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voteCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ratifies a proposed amendment to an existing industry rule following assembly vote.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ratifyRegulatoryAmendment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ratifyRegulatoryAmendment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ratifies a proposed amendment to an existing industry rule following assembly vote.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} amendmentId
 * @param {ActionParam.PrimitiveType<"string">} amendmentText
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRatified]
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedDate
 * @param {ActionParam.PrimitiveType<"timestamp">} ratifiedDate
 * @param {ActionParam.PrimitiveType<"string">} [ruleId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [voteCount]
 */
export interface ratifyRegulatoryAmendment extends ActionDefinition<ratifyRegulatoryAmendment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ratifyRegulatoryAmendment';
    description: 'Ratifies a proposed amendment to an existing industry rule following assembly vote.';
    displayName: 'Ratify Regulatory Amendment';
    modifiedEntities: {
      RegulatoryAmendment: {
        created: true;
        modified: false;
      };
    };
    parameters: ratifyRegulatoryAmendment.ParamsDefinition;
    rid: 'ri.action.ratify-regulatory-amendment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ratify-regulatory-amendment';

    signatures: ratifyRegulatoryAmendment.Signatures;
  };
  apiName: 'ratifyRegulatoryAmendment';
  type: 'action';
  unsanitizedApiName: 'ratify-regulatory-amendment';
  osdkMetadata: typeof $osdkMetadata;
}

export const ratifyRegulatoryAmendment: ratifyRegulatoryAmendment = {
  apiName: 'ratifyRegulatoryAmendment',
  type: 'action',
  unsanitizedApiName: 'ratify-regulatory-amendment',
  osdkMetadata: $osdkMetadata,
};
