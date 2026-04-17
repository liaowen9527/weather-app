export type ScopeComparisonItem = {
  label: string;
  detail: string;
  status: "intended" | "unchanged" | "excluded";
};

export type ChangeScopeViewModel = {
  summary: string;
  items: ScopeComparisonItem[];
};
