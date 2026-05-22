import React from "react";

import {
  Container,
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  IconButton
} from "@mui/material";

import {
  LocationOn,
  Phone,
  Email,
  Facebook,
  Instagram,
  Twitter
} from "@mui/icons-material";
import ResponsiveAppBar from "@/components/ResponsiveAppBar";
import Sim from "@/components/Sim";

function contact() {

  return (

    <Box
      sx={{
        backgroundColor: "#f5f7fa",
        minHeight: "100vh",
        py: 8
      }}
    >
        <ResponsiveAppBar />

      <Container maxWidth="lg">

        {/* Heading */}

        <Typography
          variant="h3"
          textAlign="center"
          fontWeight="bold"
          gutterBottom
          sx={{
            color: "#1976d2"
          }}
        >
          Contact Us
        </Typography>

        <Typography
          textAlign="center"
          sx={{
            mb: 6,
            color: "gray"
          }}
        >
          We are here to help you 24/7
        </Typography>

        <Grid container spacing={4}>

          {/* Left Side */}

          <Grid item xs={12} md={5}>

            <Paper
              elevation={4}
              sx={{
                p: 4,
                borderRadius: 4,
                height: "100%"
              }}
            >

              <Typography
                variant="h5"
                fontWeight="bold"
                gutterBottom
              >
                Hospital Information
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  mt: 3
                }}
              >
                <LocationOn
                  sx={{
                    color: "#1976d2",
                    mr: 2
                  }}
                />

                <Typography>
                  12 Medical Street,
                  Chennai, Tamil Nadu
                </Typography>

              </Box>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  mt: 3
                }}
              >
                <Phone
                  sx={{
                    color: "#1976d2",
                    mr: 2
                  }}
                />

                <Typography>
                  +91 9876543210
                </Typography>

              </Box>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  mt: 3
                }}
              >
                <Email
                  sx={{
                    color: "#1976d2",
                    mr: 2
                  }}
                />

                <Typography>
                  medicarehospital@gmail.com
                </Typography>

              </Box>

              {/* Social Icons */}

              <Box sx={{ mt: 5 }}>

                <Typography
                  variant="h6"
                  gutterBottom
                >
                  Follow Us
                </Typography>

                <IconButton
                  sx={{
                    color: "#1976d2"
                  }}
                >
                  <Facebook />
                </IconButton>

                <IconButton
                  sx={{
                    color: "#1976d2"
                  }}
                >
                  <Instagram />
                </IconButton>

                <IconButton
                  sx={{
                    color: "#1976d2"
                  }}
                >
                  <Twitter />
                </IconButton>

              </Box>

            </Paper>

          </Grid>

          {/* Right Side */}

          <Grid item xs={12} md={7}>

            <Paper
              elevation={4}
              sx={{
                p: 4,
                borderRadius: 4
              }}
            >

              <Typography
                variant="h5"
                fontWeight="bold"
                gutterBottom
              >
                Send Message
              </Typography>

              <TextField
                fullWidth
                label="Your Name"
                margin="normal"
              />

              <TextField
                fullWidth
                label="Email Address"
                margin="normal"
              />

              <TextField
                fullWidth
                label="Phone Number"
                margin="normal"
              />

              <TextField
                fullWidth
                label="Message"
                multiline
                rows={5}
                margin="normal"
              />

              <Button
                variant="contained"
                size="large"
                fullWidth
                sx={{
                  mt: 3,
                  py: 1.5,
                  backgroundColor: "#1976d2",
                  borderRadius: 3,

                  "&:hover": {
                    backgroundColor: "#0d47a1"
                  }
                }}
              >
                Send Message
              </Button>

            </Paper>

          </Grid>

        </Grid>

      </Container>
      <Sim />
           
    </Box>
        

  );
}

export default contact;