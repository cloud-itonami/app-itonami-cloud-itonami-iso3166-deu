import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMarketParticipant {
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
    hasLocalRepresentative: {
      displayName: 'HasLocalRepresentative';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    participantId: {
      displayName: 'ParticipantId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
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
    ustIdnr: {
      displayName: 'UstIdnr';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new market-entry registry record for a participant, validating USt-IdNr format and initiating the local-representative check.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasLocalRepresentative?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly participantId: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ustIdnr: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new market-entry registry record for a participant, validating USt-IdNr format and initiating the local-representative check.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMarketParticipant.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMarketParticipant.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new market-entry registry record for a participant, validating USt-IdNr format and initiating the local-representative check.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [hasLocalRepresentative]
 * @param {ActionParam.PrimitiveType<"string">} participantId
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} ustIdnr
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMarketParticipant extends ActionDefinition<registerMarketParticipant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMarketParticipant';
    description: 'Creates a new market-entry registry record for a participant, validating USt-IdNr format and initiating the local-representative check.';
    displayName: 'Register Market Participant';
    modifiedEntities: {
      MarketEntryRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMarketParticipant.ParamsDefinition;
    rid: 'ri.action.register-market-participant';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-market-participant';

    signatures: registerMarketParticipant.Signatures;
  };
  apiName: 'registerMarketParticipant';
  type: 'action';
  unsanitizedApiName: 'register-market-participant';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMarketParticipant: registerMarketParticipant = {
  apiName: 'registerMarketParticipant',
  type: 'action',
  unsanitizedApiName: 'register-market-participant',
  osdkMetadata: $osdkMetadata,
};
