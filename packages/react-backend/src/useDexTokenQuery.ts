import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { gql, GraphQLClient } from "graphql-request";
import { QueryKeys } from "./queryKeys";
import { Query } from "./types";
import { useGraphQLClient } from "./GraphQLClientProvider";

export const DEX_TOKEN_QUERY = gql`
  query DexToken {
    dexToken {
      accessToken
    }
  }
`;

export async function fetchDexToken(client: GraphQLClient) {
  const res = await client.request<Query>(DEX_TOKEN_QUERY);
  return res.dexToken.accessToken;
}

export const useDexTokenQuery = (
  options: Omit<UseQueryOptions<string, Error, string, string[]>, "queryKey" | "queryFn"> = {},
) => {
  const client = useGraphQLClient();
  return useQuery({
    ...options,
    queryKey: QueryKeys.dexToken(),
    queryFn: async () => {
      return await fetchDexToken(client);
    },
  });
};
