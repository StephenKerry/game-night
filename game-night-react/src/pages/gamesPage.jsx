import Game from '../components/Game';
import AddGameForm from '../components/Form';
import { useState, useEffect, useContext } from 'react';
import { TonightContext } from '../contexts/tonightContext';
import { getGames, addGame, deleteGame, updateGame } from "../api/games-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function GamesPage() {

  const [gameState, setGameState] = useState({ games: [] });
  const { removeFromTonight } = useContext(TonightContext);
  useEffect(() => {
    getGames().then(games => {
      setGameState({ games: games });
    });
  }, []);

  const [formState, setFormState] = useState({
    title: "",
    description: "",
    releaseDate: "",
    genre: "Party",
    platform: "PC",
    maxPlayers: ""
  });

  const playedHandler = (gameIndex) => {
    const games = [...gameState.games];
    games[gameIndex].played = !games[gameIndex].played;
    updateGame(games[gameIndex]);
    setGameState({ games });
  }

    const deleteHandler = (gameIndex) => {
    const games = [...gameState.games];
    const id = games[gameIndex]._id;
    removeFromTonight(games[gameIndex]);
    games.splice(gameIndex, 1);
    deleteGame(id);
    setGameState({ games });
  }

  const formChangeHandler = (event) => {
    let form = { ...formState };

    switch (event.target.name) {
      case "title":
        form.title = event.target.value;
        break;
      case "description":
        form.description = event.target.value;
        break;
      case "releaseDate":
        form.releaseDate = event.target.value;
        break;
      case "genre":
        form.genre = event.target.value;
        break;
      case "platform":
        form.platform = event.target.value;
        break;
      case "maxPlayers":
        form.maxPlayers = event.target.value;
        break;
      default:
        form = formState;
    }
    setFormState(form);
  }

  const formSubmitHandler = async (event) => {
    event.preventDefault();
    const games = gameState.games ? [...gameState.games] : [];
    const form = { ...formState };
    const newGame = await addGame(form);
    games.push(newGame);
    setGameState({ games });
  }

  return (
    <>
      {/* Game Card Grid */}
      <Container maxWidth="md" component="main">
        <Grid
          container
          spacing={5}
          sx={{
            justifyContent: "center"
          }}
        >
          {gameState.games.map((game, index) => (
            <Game
              title={game.title}
              description={game.description}
              releaseDate={game.releaseDate}
              genre={game.genre}
              platform={game.platform}
              maxPlayers={game.maxPlayers}
              played={game.played}
              key={game._id}
              game={game}
              markPlayed={() => playedHandler(index)}
              deleteGame={() => deleteHandler(index)}
            />
          ))}
        </Grid>
      </Container>
      {/* End Game Card Grid */}

      {/* Footer - Add Game Form */}
      <Container
        component="footer"
        sx={{
          borderTop: (theme) => `1px solid ${theme.palette.divider}`,
          my: 6,
          py: 6,
        }}
      >
        <Grid container sx={{
          justifyContent: "center"
        }}>
          <AddGameForm
            submit={formSubmitHandler}
            change={formChangeHandler}
          />
        </Grid>
      </Container>
      {/* End Footer */}

    </>
  );
}

export default GamesPage;