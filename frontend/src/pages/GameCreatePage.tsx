import { useNavigate } from "react-router";
import { type CreateGame } from "@game-tracker-app/shared";
import { useCreateGame } from "../hooks/useCreateGame";
import GameForm from "../components/games/GameForm";

export default function GameCreatePage() {
  const navigate = useNavigate();
  
  const createGameMutation = useCreateGame();
  
  const onSubmit = (data: CreateGame) => {
    createGameMutation.mutate(data, {
      onSuccess: () => navigate('/'),
    });
  };

    return (
      <main className="mx-auto max-w-2xl p-6 bg-[#ffd54f] rounded-sm m-4">
        <h1 className="mb-6 text-3xl font-bold">Ajouter un jeu</h1>
        <GameForm
          onSubmit={onSubmit}
          submitLabel="Créer le jeu"
          isSubmitting={createGameMutation.isPending}
          errorMessage={
            createGameMutation.isError
            ? createGameMutation.error.message
            : undefined
          }
          onCancel={() => navigate('/')}
        />
      </main>
    );
  }

