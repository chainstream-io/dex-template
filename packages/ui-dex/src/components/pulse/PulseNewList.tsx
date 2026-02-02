import { useCallback } from "react";
import { Token } from "@chainstream-io/sdk/openapi";
import { useTranslation } from "@chainstream/ui-base";
import { usePulseNewTokens } from "@/hooks";
import { PulseList } from "./PulseList";
import { PulseListItemBondingTooltip } from "./PulseListItemBondingTooltip";
import { RecursivePartial } from "@chainstream/core";

export function PulseNewList() {
  const { t } = useTranslation();
  const tokens = usePulseNewTokens();
  const renderTooltip = useCallback(
    (token: RecursivePartial<Token>) => <PulseListItemBondingTooltip token={token} />,
    [],
  );
  return (
    <PulseList
      title={t("extend.pulse.new")}
      tokens={tokens}
      renderTooltip={renderTooltip}
      className="border-r-0 rounded-l-lg max-lg:rounded-r-lg"
    />
  );
}
