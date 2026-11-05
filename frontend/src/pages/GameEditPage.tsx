import { useNavigate, useParams } from "react-router";
import { useGame } from "../hooks/useGame";
import type { CreateGame } from "@game-tracker-app/shared";
import GameForm from "../components/games/GameForm";
import { useUpdateGame } from "../hooks/useUpdateGame";

export default function GameEditPage(){
    const navigate = useNavigate();
    const updateGameMutation = useUpdateGame();
    const { id } = useParams();
    const { data:game, isPending, isError } = useGame(id!);



    if (isPending){
        return <p>Chargement du jeu</p>
    }

    if (isError || !game) {
        return <p>Impossible de charger le jeu</p>
    }

    const defaultValues: CreateGame = {
        title: game.title,
        status: game.status,
        platformId: game.platform.id,
        playedHours: game.playedHours ?? undefined,
        estimatedHours: game.estimatedHours ?? undefined,
        rating: game.rating ?? undefined,
        priority: game.priority ?? undefined,
      };

    const onSubmit = (data: CreateGame) => {
    updateGameMutation.mutate(
        { id: game.id, data },
        {onSuccess: () => navigate(`/games/${game.id}`)}
    );
    };

    return(
        <main className="p-8">
        <h1 className="mb-6 text-3xl font-bold">
          Modifier {game.title}
        </h1>
        <GameForm
            defaultValues={defaultValues}
            onSubmit={onSubmit}
            submitLabel="Enregistrer les modifications"
            isSubmitting={updateGameMutation.isPending}
            onCancel={()=> navigate('/')}
        />
      </main>
    )
}