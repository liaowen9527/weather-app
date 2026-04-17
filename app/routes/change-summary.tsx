import { json, type LoaderFunctionArgs } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import { ChangeScopeSummary } from "../components/change-scope-summary";
import { buildChangeScopeViewModel } from "../services/change-scope.server";

export function loader(_args: LoaderFunctionArgs) {
  return json({ model: buildChangeScopeViewModel() });
}

export default function ChangeSummaryRoute() {
  const { model } = useLoaderData<typeof loader>();

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "2rem"
      }}
    >
      <ChangeScopeSummary model={model} />
    </main>
  );
}