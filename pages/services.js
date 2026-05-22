import React from "react";
import ResponsiveAppBar from "@/components/ResponsiveAppBar";

import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent
} from "@mui/material";
import Sim from "@/components/Sim";


function services() {

  const services = [
    "Emergency Care",
    "Heart Surgery",
    "Dental Care",
    "Neurology",
    "Orthopedics",
    "Pediatrics"
  ];

  return (

    <Container sx={{ mt: 5 }}>
        <ResponsiveAppBar />

      {/* Heading */}

      <Typography
        variant="h3"
        textAlign="center"
        fontWeight="bold"
        gutterBottom
      >
        Our Services
      </Typography>

      <Typography
        textAlign="center"
        sx={{ mb: 5 }}
      >
        We provide the best healthcare services
        for our patients.
      </Typography>

      {/* Service Cards */}

      <Grid container spacing={4}>

        {services.map((service, index) => (

          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            key={index}
          >

            <Card
              sx={{
                textAlign: "center",
                p: 3,
                borderRadius: 3,

                transition: "0.3s",

                "&:hover": {
                  backgroundColor: "#1976d2",
                  color: "white",
                  transform: "scale(1.05)"
                }
              }}
            >

              <CardContent>

                <Typography
                  variant="h5"
                  fontWeight="bold"
                >
                  {service}
                </Typography>

              </CardContent>

            </Card>

          </Grid>

        ))}

      </Grid>
       <Sim />
    
   </Container>
   
  );
}

export default services;