import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateGame } from "../api/games";

export function useUpdateGame(){
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateGame,

        onSuccess: async () => {
            await queryClient.invalidateQueries({queryKey: ['games']});
        },
    });
}