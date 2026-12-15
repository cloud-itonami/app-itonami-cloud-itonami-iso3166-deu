import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-deu under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStatutoryRequirement = defineObject({
  apiName: "StatutoryRequirement",
  displayName: "Statutory Requirement",
  pluralDisplayName: "Statutory Requirements",
  description: "A single legal or regulatory requirement from the German statute catalog (schema/statute.edn) that governs market entry or procurement compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    statuteCode: str(),
    requirementText: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    isMandatory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogEntry = defineObject({
  apiName: "CultureCatalogEntry",
  displayName: "Culture Catalog Entry",
  pluralDisplayName: "Culture Catalog Entrys",
  description: "A single entry in the national regional-culture catalog for Germany, covering dishes, protected products, beverages, crafts, festivals, or heritage sites.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3Code: str(),
    category: str(),
    nameDe: str(),
    summary: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A defined phase in the market-entry compliance workflow, modeled from src/marketentry/phase.cljk, tracking progression through regulatory gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isTerminal: bool(),
    description: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceCheck = defineObject({
  apiName: "ComplianceCheck",
  displayName: "Compliance Check",
  pluralDisplayName: "Compliance Checks",
  description: "A named compliance check (HARD or SOFT) evaluated by the market-entry governor, such as local-rep-missing or ust-idnr-unverified.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkName: str(),
    severity: str(),
    description: str(),
    lastEvaluatedAt: ts(),
    passRate: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryRegistry = defineObject({
  apiName: "MarketEntryRegistry",
  displayName: "Market-Entry Registry",
  pluralDisplayName: "Market-Entry Registrys",
  description: "A registry record tracking a market participant's entry status into the German public-sector procurement market, modeled from src/marketentry/registry.cljk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    participantId: str(),
    ustIdnr: str(),
    registrationDate: ts(),
    status: str(),
    hasLocalRepresentative: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDirective = defineObject({
  apiName: "GovernanceDirective",
  displayName: "Governance Directive",
  pluralDisplayName: "Governance Directives",
  description: "A governance directive issued by the market-entry compliance governor (src/marketentry/governor.cljk) to enforce policy or escalate compliance issues.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    directiveType: str(),
    issuedAt: ts(),
    rationale: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStatutoryRequirementAppliesToPhase = defineLink({
  apiName: "statutoryRequirementAppliesToPhase",
  one: {
    object: objStatutoryRequirement,
    metadata: {
      apiName: "phasesCovered",
      displayName: "phasesCovered",
      pluralDisplayName: "phasesCovered",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "applicableRequirements",
      displayName: "applicableRequirements",
      pluralDisplayName: "applicableRequirements",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceCheckGovernsRegistry = defineLink({
  apiName: "complianceCheckGovernsRegistry",
  one: {
    object: objComplianceCheck,
    metadata: {
      apiName: "registryRecords",
      displayName: "registryRecords",
      pluralDisplayName: "registryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryRegistry,
    metadata: {
      apiName: "governingChecks",
      displayName: "governingChecks",
      pluralDisplayName: "governingChecks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceDirectiveTargetsCheck = defineLink({
  apiName: "governanceDirectiveTargetsCheck",
  one: {
    object: objGovernanceDirective,
    metadata: {
      apiName: "targetedChecks",
      displayName: "targetedChecks",
      pluralDisplayName: "targetedChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceCheck,
    metadata: {
      apiName: "issuingDirectives",
      displayName: "issuingDirectives",
      pluralDisplayName: "issuingDirectives",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCultureCatalogEntryInformsRequirement = defineLink({
  apiName: "cultureCatalogEntryInformsRequirement",
  one: {
    object: objCultureCatalogEntry,
    metadata: {
      apiName: "relatedRequirements",
      displayName: "relatedRequirements",
      pluralDisplayName: "relatedRequirements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryRequirement,
    metadata: {
      apiName: "supportingEntries",
      displayName: "supportingEntries",
      pluralDisplayName: "supportingEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMarketEntryPhaseContainsCheck = defineLink({
  apiName: "marketEntryPhaseContainsCheck",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "phaseChecks",
      displayName: "phaseChecks",
      pluralDisplayName: "phaseChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceCheck,
    metadata: {
      apiName: "containingPhases",
      displayName: "containingPhases",
      pluralDisplayName: "containingPhases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMarketParticipant = defineCreateObjectAction({
  objectType: objMarketEntryRegistry,
  apiName: "register-market-participant",
  displayName: "Register Market Participant",
  description: "Creates a new market-entry registry record for a participant, validating USt-IdNr format and initiating the local-representative check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    participantId: reqStr(),
    ustIdnr: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateComplianceCheck = defineCreateObjectAction({
  objectType: objComplianceCheck,
  apiName: "evaluate-compliance-check",
  displayName: "Evaluate Compliance Check",
  description: "Runs a named compliance check against a registry record and updates the lastEvaluatedAt timestamp and passRate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkName: reqStr(),
    severity: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernanceDirective = defineCreateObjectAction({
  objectType: objGovernanceDirective,
  apiName: "issue-governance-directive",
  displayName: "Issue Governance Directive",
  description: "Creates a new governance directive targeting a specific compliance check, used by the governor to enforce policy or escalate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    directiveType: reqStr(),
    issuedAt: reqTs(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestCultureCatalogEntry = defineCreateObjectAction({
  objectType: objCultureCatalogEntry,
  apiName: "ingest-culture-catalog-entry",
  displayName: "Ingest Culture Catalog Entry",
  description: "Adds a new entry to the national culture catalog, enforcing source-URL provenance and retrievedAt timestamp requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3Code: reqStr(),
    category: reqStr(),
    nameDe: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transitions a participant's workflow to the next phase, verifying that all HARD checks in the current phase have passed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    isTerminal: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
