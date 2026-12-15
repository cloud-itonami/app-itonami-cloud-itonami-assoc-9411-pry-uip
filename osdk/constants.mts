export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-pry-uip" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.uipindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411PryUi" as const;
export const ONTOLOGY_DISPLAY_NAME = "UIP Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking industry self-regulatory rules, membership obligations, and compliance facts of the Unión Industrial Paraguaya (UIP) under ISIC 9411." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/uip-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryRule": "ruleId",
  "MemberOrganization": "memberId",
  "ComplianceFact": "factId",
  "RegulatoryAmendment": "amendmentId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-industry-rule": {
    "objectType": "IndustryRule",
    "primaryKey": "ruleId"
  },
  "enroll-member-organization": {
    "objectType": "MemberOrganization",
    "primaryKey": "memberId"
  },
  "record-compliance-assessment": {
    "objectType": "ComplianceFact",
    "primaryKey": "factId"
  },
  "ratify-regulatory-amendment": {
    "objectType": "RegulatoryAmendment",
    "primaryKey": "amendmentId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
