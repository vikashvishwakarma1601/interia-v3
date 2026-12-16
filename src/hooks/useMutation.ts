import {
  UseMutationResult,
  useMutation as useTanstackMutation,
  type UseMutationOptions,
} from "@tanstack/react-query";

type MutationMethod<TParams, TResult> = (params: TParams) => Promise<TResult>;

interface UseMutationArgs<TParams, TResult> {
  method: MutationMethod<TParams, TResult>;
  options?: Omit<UseMutationOptions<TResult, Error, TParams>, "mutationFn">;
}

export default function useMutation<TParams, TResult>({
  method,
  options,
}: UseMutationArgs<TParams, TResult>): UseMutationResult<
  TResult,
  Error,
  TParams
> {
  return useTanstackMutation<TResult, Error, TParams>({
    mutationFn: method,
    ...options,
  });
}
