import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';


const AddGameForm = (props) => {

    return (
        <Box
            component="form"
            sx={{
                '& .MuiOutlinedInput-root': { m: 1, width: '30ch' },
            }}
            onSubmit={props.submit}
        >
            <div>
                <TextField
                    required
                    id="outlined-required"
                    name="title"
                    label="Game Title"
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                />
            </div>

                       <div>
                <TextField
                    required
                    name="releaseDate"
                    label="Release Date"
                    helperText="Can't be in the future"
                    slotProps={{
                        inputLabel: { shrink: true },
                        htmlInput: { max: new Date().toISOString().slice(0, 10) }
                    }}
                    type="date"
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <TextField
                    required
                    select
                    name="genre"
                    label="Genre"
                    defaultValue={"Party"}
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                >
                    <MenuItem key={"Party"} value={"Party"}> Party </MenuItem>
                    <MenuItem key={"Shooter"} value={"Shooter"}> Shooter </MenuItem>
                    <MenuItem key={"Racing"} value={"Racing"}> Racing </MenuItem>
                    <MenuItem key={"Sports"} value={"Sports"}> Sports </MenuItem>
                    <MenuItem key={"Survival"} value={"Survival"}> Survival </MenuItem>
                    <MenuItem key={"Strategy"} value={"Strategy"}> Strategy </MenuItem>
                </TextField>
            </div>

            <div>
                <TextField
                    required
                    select
                    name="platform"
                    label="Platform"
                    defaultValue={"PC"}
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                >
                    <MenuItem key={"PC"} value={"PC"}> PC </MenuItem>
                    <MenuItem key={"PlayStation"} value={"PlayStation"}> PlayStation </MenuItem>
                    <MenuItem key={"Xbox"} value={"Xbox"}> Xbox </MenuItem>
                    <MenuItem key={"Switch"} value={"Switch"}> Switch </MenuItem>
                </TextField>
            </div>

                        <div>
                <TextField
                    required
                    name="maxPlayers"
                    label="Max Players"
                    type="number"
                    helperText="Whole number from 1 to 100"
                    slotProps={{
                        inputLabel: { shrink: true },
                        htmlInput: { min: 1, max: 100, step: 1 }
                    }}
                    onChange={(event) => props.change(event)}
                />
            </div>
            <div>
                <TextField
                    name="description"
                    id="outlined-multiline-static"
                    label="Game Details"
                    slotProps={{ inputLabel: { shrink: true } }}
                    multiline
                    rows={4}
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    sx={{
                        m: 1,
                        p: 1,
                        width: '95%'
                    }}
                >
                    Add Game
                </Button>
            </div>
        </Box>

    )
};

export default AddGameForm;