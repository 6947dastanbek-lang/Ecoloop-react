import React from "react";
import { Box, Container, Stack, Tabs } from "@mui/material";
import Typography from "@mui/material/Typography";
import Tab from "@mui/material/Tab";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Button from "@mui/material/Button";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";
import "../../../css/help.css";
import { faq } from "../../../lib/data/faq";
import { terms } from "../../../lib/data/terms";

export default function HelpPage() {
    const [value, setValue] = React.useState("1");

    /** HANDLERS **/
    const handleChange = (e: React.SyntheticEvent, newValue: string) => {
        setValue(newValue);
    };

    return (
        <div className={"help-page"}>
            <Container className={"help-container"}>
                <h1 className="page-title">Help</h1>
                <TabContext value={value}>
                    <Box className={"help-menu"}>
                        <Tabs
                            value={value}
                            onChange={handleChange}
                            aria-label="Help sections"
                            className={"table_list"}
                        >
                            <Tab label="Store rules" value={"1"} />
                            <Tab label="FAQ" value={"2"} />
                            <Tab label="Contact" value={"3"} />
                        </Tabs>
                    </Box>
                    <Stack className={"help-main-content"}>
                        <TabPanel value={"1"}>
                            <ol className={"rules-frame"}>
                                {terms.map((value, number) => {
                                    return <li key={number}>{value}</li>;
                                })}
                            </ol>
                        </TabPanel>
                        <TabPanel value={"2"}>
                            <Stack className={"accordion-menu"}>
                                {faq.map((value, number) => {
                                    return (
                                        <Accordion key={number} disableGutters elevation={0}>
                                            <AccordionSummary
                                                expandIcon={<ExpandMoreIcon />}
                                                aria-controls={`faq-${number}-content`}
                                                id={`faq-${number}-header`}
                                            >
                                                <Typography fontWeight={600}>
                                                    {value.question}
                                                </Typography>
                                            </AccordionSummary>
                                            <AccordionDetails>
                                                <Typography color="text.secondary">
                                                    {value.answer}
                                                </Typography>
                                            </AccordionDetails>
                                        </Accordion>
                                    );
                                })}
                            </Stack>
                        </TabPanel>
                        <TabPanel value={"3"}>
                            <Stack className={"admin-letter-box"}>
                                <Box className={"admin-letter-frame"}>
                                    <h2>Write to the store</h2>
                                    <p>
                                        Questions about an order, a product or
                                        a return. We reply within one working
                                        day.
                                    </p>
                                </Box>
                                <form
                                    action={"#"}
                                    method={"POST"}
                                    className={"admin-letter-form"}
                                >
                                    <div className={"admin-input-box"}>
                                        <label>Your name</label>
                                        <input
                                            type={"text"}
                                            name={"memberNick"}
                                            placeholder={"Type your name here"}
                                        />
                                    </div>
                                    <div className={"admin-input-box"}>
                                        <label>Your email</label>
                                        <input
                                            type={"text"}
                                            name={"memberEmail"}
                                            placeholder={"Type your email here"}
                                        />
                                    </div>
                                    <div className={"admin-input-box"}>
                                        <label>Message</label>
                                        <textarea
                                            name={"memberMsg"}
                                            placeholder={"Your message"}
                                        ></textarea>
                                    </div>
                                    <Box
                                        display={"flex"}
                                        justifyContent={"flex-end"}
                                        sx={{ mt: "20px" }}
                                    >
                                        <Button
                                            type={"submit"}
                                            variant="contained"
                                        >
                                            Send message
                                        </Button>
                                    </Box>
                                </form>
                            </Stack>
                        </TabPanel>
                    </Stack>
                </TabContext>
            </Container>
        </div>
    );
}
