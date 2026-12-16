import {
  useQuery as useTanstackQuery,
  type QueryKey,
  type UseQueryOptions,
  type UseQueryResult,
} from "@tanstack/react-query";
import { flattenDeep, values } from "lodash-es";

type QueryMethod<TParams, TResult> = (params: TParams) => Promise<TResult>;

function isScalarQueryParam(
  params: unknown,
): params is string | number | boolean {
  const t = typeof params;
  return ["number", "string", "boolean"].includes(t);
}

interface UseQueryArgs<TParams, TQueryFnData, TSelected = TQueryFnData> {
  method: QueryMethod<TParams, TQueryFnData>;
  params?: TParams;
  queryKey?: QueryKey;
  options?: Omit<
    UseQueryOptions<TQueryFnData, Error, TSelected, QueryKey>,
    "queryKey" | "queryFn"
  >;
}

export default function useQuery<
  TParams,
  TQueryFnData,
  TSelected = TQueryFnData,
>({
  method,
  params,
  queryKey,
  options,
}: UseQueryArgs<TParams, TQueryFnData, TSelected>): UseQueryResult<
  TSelected,
  Error
> {
  const derievedKey: QueryKey =
    queryKey ??
    (isScalarQueryParam(params)
      ? [method.name, params]
      : [method.name, ...flattenDeep(values(params as object))]);

  return useTanstackQuery<TQueryFnData, Error, TSelected, QueryKey>({
    queryKey: derievedKey,
    queryFn: () => method(params!),
    ...options,
  });
}
