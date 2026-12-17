import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.BunruiTaikeiScheme",
  displayName: "Bunrui Taikei Scheme",
  pluralDisplayName: "Bunrui Taikei Schemes",
  primaryKeyPropertyApiName: "schemeId",
  titlePropertyApiName: "schemeId",
  properties: [
    { apiName: "schemeId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIso3166DeuSchemeEntry = defineObject({
  apiName: "Iso3166DeuSchemeEntry",
  displayName: "ISO3166-DEU Scheme Entry",
  pluralDisplayName: "ISO3166-DEU Scheme Entrys",
  description: "Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (ISO3166-DEU).",
  primaryKeyPropertyApiName: "schemeEntryId",
  titlePropertyApiName: "schemeEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    schemeEntryId: str(),
    schemeCode: str(),
    canonicalParentScheme: str(),
    codebookDigest: str(),
    revisionLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIso3166DeuConceptNode = defineObject({
  apiName: "Iso3166DeuConceptNode",
  displayName: "ISO3166-DEU Concept Node",
  pluralDisplayName: "ISO3166-DEU Concept Nodes",
  description: "Deterministic classification node implementing oac.KuniChiikiBunrui.",
  primaryKeyPropertyApiName: "conceptNodeId",
  titlePropertyApiName: "conceptNodeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    conceptNodeId: str(),
    classificationCode: str(),
    canonicalLabel: str(),
    hierarchyDepth: int(),
    parentConceptCode: str(),
    schemeEntryId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIso3166DeuCrosswalkEdge = defineObject({
  apiName: "Iso3166DeuCrosswalkEdge",
  displayName: "ISO3166-DEU Crosswalk Edge",
  pluralDisplayName: "ISO3166-DEU Crosswalk Edges",
  description: "Deterministic typed crosswalk link connecting ISO3166-DEU concepts to external registries.",
  primaryKeyPropertyApiName: "crosswalkEdgeId",
  titlePropertyApiName: "crosswalkEdgeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    crosswalkEdgeId: str(),
    targetSchemeCode: str(),
    targetConceptCode: str(),
    mappingRelation: str(),
    conceptNodeId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIso3166DeuReceipt = defineObject({
  apiName: "Iso3166DeuReceipt",
  displayName: "ISO3166-DEU Yataverse Receipt",
  pluralDisplayName: "ISO3166-DEU Yataverse Receipts",
  description: "Content-addressed CARv2 / B2 persistence receipt for ISO3166-DEU.",
  primaryKeyPropertyApiName: "receiptId",
  titlePropertyApiName: "receiptId",
  implementsInterfaces: interfaceMapping,
  properties: {
    receiptId: str(),
    rootCid: str(),
    storageBackend: str(),
    verifiedAt: ts(),
    schemeEntryId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSchemeToConceptNodes = defineLink({
  apiName: "schemeToConceptNodes",
  one: {
    object: objIso3166DeuSchemeEntry,
    metadata: {
      apiName: "conceptNodes",
      displayName: "conceptNodes",
      pluralDisplayName: "conceptNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIso3166DeuConceptNode,
    metadata: {
      apiName: "schemeEntry",
      displayName: "schemeEntry",
      pluralDisplayName: "schemeEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "schemeEntryId",
});

export const linkConceptToCrosswalkEdges = defineLink({
  apiName: "conceptToCrosswalkEdges",
  one: {
    object: objIso3166DeuConceptNode,
    metadata: {
      apiName: "crosswalkEdges",
      displayName: "crosswalkEdges",
      pluralDisplayName: "crosswalkEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIso3166DeuCrosswalkEdge,
    metadata: {
      apiName: "sourceConcept",
      displayName: "sourceConcept",
      pluralDisplayName: "sourceConcept",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "conceptNodeId",
});

export const linkSchemeToReceipts = defineLink({
  apiName: "schemeToReceipts",
  one: {
    object: objIso3166DeuSchemeEntry,
    metadata: {
      apiName: "persistenceReceipts",
      displayName: "persistenceReceipts",
      pluralDisplayName: "persistenceReceipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIso3166DeuReceipt,
    metadata: {
      apiName: "schemeEntry",
      displayName: "schemeEntry",
      pluralDisplayName: "schemeEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "schemeEntryId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "iso3166DeuToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "iso3166DeuGovernedRecords",
      displayName: "iso3166DeuGovernedRecords",
      pluralDisplayName: "iso3166DeuGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIso3166DeuSchemeEntry,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "iso3166DeuToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "iso3166DeuSchemeItems",
      displayName: "iso3166DeuSchemeItems",
      pluralDisplayName: "iso3166DeuSchemeItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIso3166DeuSchemeEntry,
    metadata: {
      apiName: "canonicalScheme",
      displayName: "canonicalScheme",
      pluralDisplayName: "canonicalScheme",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionConfirmTaxonomyScheme = defineCreateObjectAction({
  objectType: objIso3166DeuSchemeEntry,
  apiName: "confirm-taxonomy-scheme",
  displayName: "Confirm Taxonomy Scheme",
  description: "Confirm ISO3166-DEU scheme linkage to itonami .kotoba with VALIDATE_ONLY dry-run.",
  status: "active",
  parameterConfiguration: {
    schemeEntryId: reqStr(),
    schemeCode: reqStr(),
    canonicalParentScheme: reqStr(),
    codebookDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterConceptNode = defineCreateObjectAction({
  objectType: objIso3166DeuConceptNode,
  apiName: "register-concept-node",
  displayName: "Register Concept Node",
  description: "Deterministically register a ISO3166-DEU concept node from the official codebook.",
  status: "active",
  parameterConfiguration: {
    conceptNodeId: reqStr(),
    classificationCode: reqStr(),
    canonicalLabel: reqStr(),
    hierarchyDepth: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCrosswalkEdge = defineCreateObjectAction({
  objectType: objIso3166DeuCrosswalkEdge,
  apiName: "record-crosswalk-edge",
  displayName: "Record Crosswalk Edge",
  description: "Record a verified crosswalk edge from ISO3166-DEU.",
  status: "active",
  parameterConfiguration: {
    crosswalkEdgeId: reqStr(),
    targetSchemeCode: reqStr(),
    targetConceptCode: reqStr(),
    mappingRelation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
