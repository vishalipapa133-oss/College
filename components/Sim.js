"use client";

import React from "react";

import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton
} from "@mui/material";

import {
  Facebook,
  Instagram,
  Twitter,
  LinkedIn,
  LocalHospital
} from "@mui/icons-material";

function Sim() {

  return (

    <Box
      sx={{
        backgroundColor: "#0d47a1",
        color: "white",
        pt: 6,
        pb: 3,
        mt: 5
      }}
    >

      <Container maxWidth="lg">

        <Grid container spacing={4}>

          {/* Hospital Info */}

          <Grid item xs={12} md={4}>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                mb: 2
              }}
            >

              <LocalHospital
                sx={{
                  mr: 1,
                  fontSize: 30
                }}
              />

              <Typography
                variant="h5"
                fontWeight="bold"
              >
                MediCare
              </Typography>

            </Box>

            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.8
              }}
            >
              We provide advanced healthcare
              services with expert doctors
              and modern medical facilities.
            </Typography>

          </Grid>

          {/* Quick Links */}

          <Grid item xs={12} md={4}>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
            >
              Quick Links
            </Typography>

            <Typography sx={{ mb: 1 }}>
              Home
            </Typography>

            <Typography sx={{ mb: 1 }}>
              About
            </Typography>

            <Typography sx={{ mb: 1 }}>
              Services
            </Typography>

            <Typography sx={{ mb: 1 }}>
              Contact
            </Typography>

          </Grid>

          {/* Contact Info */}

          <Grid item xs={12} md={4}>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
            >
              Contact Us
            </Typography>

            <Typography sx={{ mb: 1 }}>
              📍 Chennai, Tamil Nadu
            </Typography>

            <Typography sx={{ mb: 1 }}>
              📞 +91 9876543210
            </Typography>

            <Typography sx={{ mb: 2 }}>
              ✉ medicare@gmail.com
            </Typography>

            {/* Social Icons */}

            <Box>

              <IconButton
                sx={{ color: "white" }}
              >
                <Facebook />
              </IconButton>

              <IconButton
                sx={{ color: "white" }}
              >
                <Instagram />
              </IconButton>

              <IconButton
                sx={{ color: "white" }}
              >
                <Twitter />
              </IconButton>

              <IconButton
                sx={{ color: "white" }}
              >
                <LinkedIn />
              </IconButton>

            </Box>

          </Grid>

        </Grid>

        {/* Bottom Footer */}

        <Box
          sx={{
            borderTop:
              "1px solid rgba(255,255,255,0.2)",

            mt: 4,
            pt: 3,

            textAlign: "center"
          }}
        >

          <Typography variant="body2">
            © 2026 MediCare Hospital.
            All Rights Reserved.
          </Typography>

        </Box>

      </Container>

    </Box>

  );
}

export default Sim;