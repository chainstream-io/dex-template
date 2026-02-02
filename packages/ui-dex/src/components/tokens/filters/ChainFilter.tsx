import { CHAIN_ID } from "@chainstream/core";
import { useTokenListContext } from "../TokenListContext";
import { ChainSelect, ChainSelectProps } from "@/components/ChainSelect";

export function ChainFilter(props: Pick<ChainSelectProps, "trigger">) {
  const { chainId, setChainId } = useTokenListContext();
  return <ChainSelect chainId={chainId as CHAIN_ID} onSelect={setChainId} {...props} />;
}
