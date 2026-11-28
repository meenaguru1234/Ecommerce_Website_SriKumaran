import React from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  IconButton,
} from "@mui/material";

import LocationOnIcon from "@mui/icons-material/LocationOn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";

const Contactus = () => {
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "80vh",
        padding: {
          xs: "40px 20px",
          sm: "50px 40px",
          md: "80px 8%",
        },
        boxSizing: "border-box",
      }}
    >
      {/* Main Container */}
      <Box
        sx={{
          display: "flex",
          gap: { xs: 4, md: 7 },
          alignItems: "flex-start",

          // Mobile
          flexDirection: {
            xs: "column",
            md: "row",
          },
        }}
      >
        {/* ================= LEFT SIDE ================= */}

        <Paper
          elevation={0}
          sx={{
            width: {
              xs: "100%",
              md: "38%",
            },
            border: "1px solid #e0e0e0",
            borderRadius: "6px",
            padding: {
              xs: "25px",
              md: "30px",
            },
            boxSizing: "border-box",
          }}
        >
          <Typography
            variant="h5"
            sx={{
              fontWeight: 600,
              marginBottom: "30px",
              color: "#222",
            }}
          >
            Find us here
          </Typography>

          {/* Address */}
          <Box
            sx={{
              display: "flex",
              gap: 2,
              marginBottom: "25px",
            }}
          >
            <Box
              sx={{
                width: 42,
                height: 42,
                border: "1px solid #e0e0e0",
                borderRadius: "7px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <LocationOnIcon sx={{ color: "#666" }} />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontWeight: 600,
                  marginBottom: "3px",
                }}
              >
                Address
              </Typography>

              <Typography
                sx={{
                  color: "#666",
                  lineHeight: 1.6,
                }}
              >
                No: 241, Kunnathur Rd - Perundurai,
                <br />
                Erode, Perundurai, Tamil Nadu,
                <br />
                Perundurai, 638052, India
              </Typography>
            </Box>
          </Box>

          {/* Email */}
          <Box
            sx={{
              display: "flex",
              gap: 2,
              marginBottom: "25px",
            }}
          >
            <Box
              sx={{
                width: 42,
                height: 42,
                border: "1px solid #e0e0e0",
                borderRadius: "7px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <EmailIcon sx={{ color: "#666" }} />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontWeight: 600,
                  marginBottom: "3px",
                }}
              >
                Email
              </Typography>

              <Typography sx={{ color: "#666" }}>
                info@srikumaranfurniture.com
              </Typography>
            </Box>
          </Box>

          {/* Phone */}
          <Box
            sx={{
              display: "flex",
              gap: 2,
              marginBottom: "25px",
            }}
          >
            <Box
              sx={{
                width: 42,
                height: 42,
                border: "1px solid #e0e0e0",
                borderRadius: "7px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <PhoneIcon sx={{ color: "#666" }} />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontWeight: 600,
                  marginBottom: "3px",
                }}
              >
                Phone
              </Typography>

              <Typography sx={{ color: "#666" }}>
                919500577705
              </Typography>
            </Box>
          </Box>

          {/* Social Media */}
          <Box
            sx={{
              display: "flex",
              gap: 1,
              marginTop: "10px",
            }}
          >
            <IconButton>
              <FacebookIcon />
            </IconButton>

            <IconButton>
              <InstagramIcon />
            </IconButton>

            <IconButton>
              <YouTubeIcon />
            </IconButton>
          </Box>
        </Paper>

        {/* ================= RIGHT SIDE ================= */}

        <Box
          sx={{
            width: {
              xs: "100%",
              md: "62%",
            },
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontSize: {
                xs: "30px",
                md: "34px",
              },
              fontWeight: 700,
              marginBottom: "35px",
              color: "#1d1d1d",
            }}
          >
            Get in touch
          </Typography>

          {/* Name + Email */}
          <Box
            sx={{
              display: "flex",
              gap: 2.5,
              flexDirection: {
                xs: "column",
                sm: "row",
              },
            }}
          >
            {/* Name */}
            <Box sx={{ width: "100%" }}>
              <Typography
                sx={{
                  fontWeight: 500,
                  marginBottom: "10px",
                }}
              >
                Your Name (required)
              </Typography>

              <TextField
                fullWidth
                placeholder="Enter Your Name"
                variant="outlined"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "6px",
                  },
                }}
              />
            </Box>

            {/* Email */}
            <Box sx={{ width: "100%" }}>
              <Typography
                sx={{
                  fontWeight: 500,
                  marginBottom: "10px",
                }}
              >
                Your Email (required)
              </Typography>

              <TextField
                fullWidth
                placeholder="Enter Your Email"
                variant="outlined"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "6px",
                  },
                }}
              />
            </Box>
          </Box>

          {/* Subject */}
          <Box sx={{ marginTop: "20px" }}>
            <Typography
              sx={{
                fontWeight: 500,
                marginBottom: "10px",
              }}
            >
              Subject*
            </Typography>

            <TextField
              fullWidth
              placeholder="Enter Your Subject"
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "6px",
                },
              }}
            />
          </Box>

          {/* Message */}
          <Box sx={{ marginTop: "20px" }}>
            <Typography
              sx={{
                fontWeight: 500,
                marginBottom: "10px",
              }}
            >
              Message *
            </Typography>

            <TextField
              fullWidth
              multiline
              rows={4}
              placeholder="Write your message here"
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "6px",
                },
              }}
            />
          </Box>

          {/* Button */}
          <Button
            variant="contained"
            sx={{
              marginTop: "25px",
              backgroundColor: "#222",
              color: "#fff",
              padding: "14px 34px",
              fontSize: "16px",
              fontWeight: 600,
              borderRadius: "6px",
              textTransform: "none",

              "&:hover": {
                backgroundColor: "#000",
              },
            }}
          >
            Send Message
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default Contactus;
