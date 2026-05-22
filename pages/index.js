
import React from "react";

import {
  Box,
  Typography,
  Button,
  Container
} from "@mui/material";

import ResponsiveAppBar from "@/components/ResponsiveAppBar";
import Sim from "@/components/Sim";



export default function Page() {

  return (

    <>

      {/* Navbar */}

      <ResponsiveAppBar />

      {/* Hero Section */}

      <Box
        sx={{
          width: "100%",

          height: "100vh",

          backgroundImage:
            "url('https://images.unsplash.com/photo-1586773860418-d37222d8fce3')",

          backgroundSize: "cover",

          backgroundPosition: "center",

          backgroundRepeat: "no-repeat",

          display: "flex",

          alignItems: "center",

          justifyContent: "center",

          position: "relative"
        }}
      >

        {/* Dark Overlay */}

        <Box
          sx={{
            position: "absolute",

            top: 0,
            left: 0,

            width: "100%",
            height: "100%",

            backgroundColor: "rgba(0,0,0,0.5)"
          }}
        />

        {/* Content Section */}

        <Container
          maxWidth="md"

          sx={{
            position: "relative",

            zIndex: 1,

            textAlign: "center",

            color: "white"
          }}
        >

          {/* Heading */}

          <Typography
            variant="h2"

            fontWeight="bold"

            gutterBottom

            sx={{
              fontSize: {
                xs: "2rem",
                md: "4rem"
              }
            }}
          >
            Welcome to MediCare Hospital
          </Typography>

          {/* Paragraph */}

          <Typography
            variant="h6"

            sx={{
              mb: 4,

              lineHeight: 1.8,

              color: "#f1f1f1"
            }}
          >
            We provide advanced healthcare
            services with expert doctors,
            modern technology, and
            compassionate patient care.
          </Typography>

          {/* Button */}

          <Button
            variant="contained"

            size="large"

            sx={{
              px: 5,
              py: 1.5,

              fontSize: "1rem",

              backgroundColor: "#1976d2",

              borderRadius: "30px",

              "&:hover": {
                backgroundColor: "#0d47a1"
              }
            }}
          >
            Book Appointment
          </Button>

        </Container>

      </Box>
      <Sim/>

    </>

  );
}