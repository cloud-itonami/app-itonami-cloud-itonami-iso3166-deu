export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-deu" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.deumarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Deu" as const;
export const ONTOLOGY_DISPLAY_NAME = "DEU Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Germany's public-sector market-entry and procurement compliance actor, covering statutory requirements, regional culture catalogs, market-entry phases, and compliance governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/deu-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StatutoryRequirement": "entityId",
  "CultureCatalogEntry": "entityId",
  "MarketEntryPhase": "entityId",
  "ComplianceCheck": "entityId",
  "MarketEntryRegistry": "entityId",
  "GovernanceDirective": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-participant": {
    "objectType": "MarketEntryRegistry",
    "primaryKey": "entityId"
  },
  "evaluate-compliance-check": {
    "objectType": "ComplianceCheck",
    "primaryKey": "entityId"
  },
  "issue-governance-directive": {
    "objectType": "GovernanceDirective",
    "primaryKey": "entityId"
  },
  "ingest-culture-catalog-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
