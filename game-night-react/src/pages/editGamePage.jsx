import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";
import { Container, Typography, TextField, Button, Stack, MenuItem } from "@mui/material";
import { updateGame } from "../api/games-api";

const EditGamePage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const game = location.state ? location.state.game : null;

    const [formState, setFormState] = useState(game ? {
        ...game,
        releaseDate: game.releaseDate ? game.releaseDate.slice(0, 10) : ""
    } : null);

    
    if (!game) {
        return <Navigate to="/games" />;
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
    };

    const formSubmitHandler = async (event) => {
        event.preventDefault();
        await updateGame(formState);
        navigate("/games");
    };

    return (
        <Container maxWidth="xs" sx={{ mt: 4, textAlign: "center" }}>
            <Stack component="form" spacing={2} onSubmit={formSubmitHandler}>
                <Typography variant="h4">
                    Edit Game
                </Typography>

                <TextField
                    required
                    name="title"
                    label="Game Title"
                    value={formState.title}
                    onChange={formChangeHandler}
                />

                               <TextField
                    required
                    name="releaseDate"
                    label="Release Date"
                    type="date"
                    helperText="Can't be in the future"
                    slotProps={{
                        inputLabel: { shrink: true },
                        htmlInput: { max: new Date().toISOString().slice(0, 10) }
                    }}
                    value={formState.releaseDate}
                    onChange={formChangeHandler}
                />

                <TextField
                    required
                    select
                    name="genre"
                    label="Genre"
                    value={formState.genre}
                    onChange={formChangeHandler}
                >
                    <MenuItem key={"Party"} value={"Party"}> Party </MenuItem>
                    <MenuItem key={"Shooter"} value={"Shooter"}> Shooter </MenuItem>
                    <MenuItem key={"Racing"} value={"Racing"}> Racing </MenuItem>
                    <MenuItem key={"Sports"} value={"Sports"}> Sports </MenuItem>
                    <MenuItem key={"Survival"} value={"Survival"}> Survival </MenuItem>
                    <MenuItem key={"Strategy"} value={"Strategy"}> Strategy </MenuItem>
                </TextField>

                <TextField
                    required
                    select
                    name="platform"
                    label="Platform"
                    value={formState.platform}
                    onChange={formChangeHandler}
                >
                    <MenuItem key={"PC"} value={"PC"}> PC </MenuItem>
                    <MenuItem key={"PlayStation"} value={"PlayStation"}> PlayStation </MenuItem>
                    <MenuItem key={"Xbox"} value={"Xbox"}> Xbox </MenuItem>
                    <MenuItem key={"Switch"} value={"Switch"}> Switch </MenuItem>
                </TextField>

                                <TextField
                    required
                    name="maxPlayers"
                    label="Max Players"
                    type="number"
                    helperText="Whole number from 1 to 100"
                    slotProps={{
                        htmlInput: { min: 1, max: 100, step: 1 }
                    }}
                    value={formState.maxPlayers}
                    onChange={formChangeHandler}
                />

                <TextField
                    name="description"
                    label="Game Details"
                    multiline
                    rows={4}
                    value={formState.description}
                    onChange={formChangeHandler}
                />

                <Button type="submit" variant="contained">
                    Save Changes
                </Button>

                <Button variant="outlined" onClick={() => navigate("/games")}>
                    Cancel
                </Button>
            </Stack>
        </Container>
    );
};

export default EditGamePage;