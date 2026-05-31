import * as React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Container from "@mui/material/Container";
import Switch from "@mui/material/Switch";
import Collapse from "@mui/material/Collapse";
const label = { slotProps: { input: { "aria-label": "Switch demo" } } };
export default function DisabledAccordion() {
  const id = React.useId();
  const [checked, setChecked] = React.useState(false);
  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <div style={{ marginTop: "200px" }}>
        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls={`${id}-panel1-content`}
            id={`${id}-panel1-header`}
          >
            <Typography component="span">Accordion 1</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse malesuada lacus ex, sit amet blandit leo lobortis
              eget.
            </Typography>
          </AccordionDetails>
        </Accordion>
        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls={`${id}-panel2-content`}
            id={`${id}-panel2-header`}
          >
            <Typography component="span">Accordion 2</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Switch
              {...label}
              defaultChecked
              value={checked}
              onChange={() => {
                setChecked((prev) => !prev);
              }}
            />
          </AccordionDetails>
        </Accordion>
      </div>
      <Collapse in={checked} collapsedSize={70}>
        <div
          style={{
            marginTop: "16px",
            backgroundColor: "#5b4e4e",
            padding: "16px",
            borderRadius: "8px",
            height: "300px",
          }}
        >
          Hello World
        </div>
      </Collapse>
    </Container>
  );
}
