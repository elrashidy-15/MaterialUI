import { useState } from "react";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import { deepOrange, deepPurple } from "@mui/material/colors";
import Checkbox from "@mui/material/Checkbox";
import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import VolumeDown from "@mui/icons-material/VolumeDown";
import VolumeUp from "@mui/icons-material/VolumeUp";
import Container from "@mui/material/Container";
import ArchiveSharpIcon from '@mui/icons-material/ArchiveSharp';
import DeleteSharpIcon from '@mui/icons-material/DeleteSharp';
import StarSharpIcon from '@mui/icons-material/StarSharp';
import SendSharpIcon from '@mui/icons-material/SendSharp';

const label = { inputProps: { "aria-label": "Checkbox demo" } };

export default function Material() {
  const [value, setValue] = useState(30);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Container maxWidth="sm">
      <Stack direction="row" spacing={2} style={{ backgroundColor: "teal" }}>
        <Button color="primary" variant="contained">
          Primary
        </Button>
        <Button color="secondary" variant="contained">
          Secondary
        </Button>
        <Button
          onClick={() => {
            alert("Clicked");
          }}
          variant="contained"
          color="success"
        >
          Success
        </Button>
        <Button variant="contained" color="error">
          Error
        </Button>
        <ArchiveSharpIcon color="error" fontSize="large" />
        <DeleteSharpIcon color="primary" fontSize="large" />
        <StarSharpIcon color="secondary" fontSize="large" />
        <SendSharpIcon color="" fontSize="large" />
        {/* <Avatar>H</Avatar>
      <Avatar sx={{ bgcolor: deepOrange[500] }}>N</Avatar>
      <Avatar sx={{ bgcolor: deepPurple[500] }}>OP</Avatar> */}
        {/* <div>
        <Checkbox {...label} defaultChecked />
        <Checkbox {...label} />
        <Checkbox {...label} disabled />
        <Checkbox {...label} disabled checked />
      </div> */}
        {/* <Box sx={{ width: 200 }}>
        <Stack spacing={2} direction="row" sx={{ alignItems: "center", mb: 1 }}>
          <VolumeDown />
          <Slider aria-label="Volume" value={value} onChange={handleChange} />
          <VolumeUp />
        </Stack>
      </Box> */}
      </Stack>
    </Container>
  );
}
