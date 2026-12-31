"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ActionState } from "@/lib/CreateSafeAction";
import { CardDetails } from "@/types";

/**
 * Runs a server action for the open card.
 * `preview` shows the change at once. If saving fails, the refetch undoes it.
 */
export const useCardMutation = <TInput, TOutput>(
  cardId: string,
  action: (input: TInput) => Promise<ActionState<TInput, TOutput>>,
  preview?: (card: CardDetails, input: TInput) => Partial<CardDetails>
) => {
  const queryClient = useQueryClient();
  const queryKey = ["card", cardId];

  return useMutation({
    mutationKey: queryKey,
    mutationFn: async (input: TInput) => {
      const { data, error, fieldErrors } = await action(input);
      if (!data) {
        const [fieldError] = Object.values<string[] | undefined>(
          fieldErrors ?? {}
        ).flat();
        throw new Error(error ?? fieldError ?? "Something went wrong");
      }
      return data;
    },
    onMutate: async (input) => {
      if (!preview) return;
      await queryClient.cancelQueries({ queryKey });
      queryClient.setQueryData<CardDetails>(
        queryKey,
        (card) => card && { ...card, ...preview(card, input) }
      );
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      // Refetch after the last of several quick changes, so none flicker back.
      if (queryClient.isMutating({ mutationKey: queryKey }) > 1) return;
      queryClient.invalidateQueries({ queryKey: ["card-logs", cardId] });
      return queryClient.invalidateQueries({ queryKey });
    },
  });
};
