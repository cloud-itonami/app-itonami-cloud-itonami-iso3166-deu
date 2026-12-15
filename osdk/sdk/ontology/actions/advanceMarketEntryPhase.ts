import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceMarketEntryPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    description: {
      displayName: 'Description';
      multiplicity: false;
      nullable: true;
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
    isTerminal: {
      displayName: 'IsTerminal';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    phaseName: {
      displayName: 'PhaseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseOrder: {
      displayName: 'PhaseOrder';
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
   * Transitions a participant's workflow to the next phase, verifying that all HARD checks in the current phase have passed.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly description?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTerminal: ActionParam.PrimitiveType<'boolean'>;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly phaseOrder: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a participant's workflow to the next phase, verifying that all HARD checks in the current phase have passed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceMarketEntryPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceMarketEntryPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a participant's workflow to the next phase, verifying that all HARD checks in the current phase have passed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [description]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isTerminal
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"integer">} phaseOrder
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceMarketEntryPhase extends ActionDefinition<advanceMarketEntryPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceMarketEntryPhase';
    description: "Transitions a participant's workflow to the next phase, verifying that all HARD checks in the current phase have passed.";
    displayName: 'Advance Market-Entry Phase';
    modifiedEntities: {
      MarketEntryPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceMarketEntryPhase.ParamsDefinition;
    rid: 'ri.action.advance-market-entry-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-market-entry-phase';

    signatures: advanceMarketEntryPhase.Signatures;
  };
  apiName: 'advanceMarketEntryPhase';
  type: 'action';
  unsanitizedApiName: 'advance-market-entry-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceMarketEntryPhase: advanceMarketEntryPhase = {
  apiName: 'advanceMarketEntryPhase',
  type: 'action',
  unsanitizedApiName: 'advance-market-entry-phase',
  osdkMetadata: $osdkMetadata,
};
