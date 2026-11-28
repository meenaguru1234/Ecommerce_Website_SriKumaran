import { useState } from "react";
import {Dialog, DialogContent, Box,  Typography, TextField,  Button,  IconButton,  Switch,  Divider,  InputAdornment,} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import FacebookIcon from "@mui/icons-material/Facebook";
import GoogleIcon from '@mui/icons-material/Google';
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import logo from "../../assets/images/companylogo.png";


const LoginModal = ({ open, handleClose }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  return (

    <Dialog open={open}  onClose={handleClose}  maxWidth="sm"  fullWidth
       PaperProps={{  sx: {   width: "380px",  maxWidth: "75%", borderRadius: "10px", margin: "30px",  },  }}
        >
      {/* Close Button */}
      <IconButton onClick={handleClose} sx={{ position: "absolute",  right: "10px",  top: "10px",   width: "40px",  height: "40px",
                    backgroundColor: "white", boxShadow: 2,   "&:hover": { backgroundColor: "#f5f5f5", },}}   >
        <CloseIcon />
      </IconButton>

      <DialogContent  sx={{
          padding: {
            xs: "25px",
            sm: "35px",
          },
        }}
      >
        {/* Logo */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "10px",
          }}
        >
          <Box
            component="img"
            src={logo}
            alt="Sri Kumaran Furniture"
            sx={{
              width: "200px",
              height: "auto",
              objectFit: "contain",
            }}
          />
        </Box>

        {/* Heading */}
        <Typography
          sx={{
            textAlign: "center",
            color: "#666",
            fontSize: "18px",
            marginBottom: "5px",
          }}
        >
          Login with your email & password
        </Typography>

        {/* Email */}
        <Typography
          sx={{
            fontWeight: 600,
            marginBottom: "5px",
            color: "#333",
          }}
        >
          Email *
        </Typography>

        <TextField
          fullWidth
          variant="outlined"
          size="medium"
          sx={{
            marginBottom: "5px",

            "& .MuiOutlinedInput-root": {
              borderRadius: "7px",
            },
          }}
        />

        {/* Password */}
        <Typography
          sx={{
            fontWeight: 600,
            marginBottom: "5px",
            color: "#333",
          }}
        >
          Password*
        </Typography>

        <TextField
          fullWidth
          type={showPassword ? "text" : "password"}
          variant="outlined"
          sx={{
            marginBottom: "5px",

            "& .MuiOutlinedInput-root": {
              borderRadius: "7px",
            },
          }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword(!showPassword)}
                  edge="end"
                >
                  {showPassword ? (
                    <VisibilityOffIcon />
                  ) : (
                    <VisibilityIcon />
                  )}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        {/* Remember + Forgot */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "10px",
          }}
        >
          {/* Remember Me */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
            }}
          >
            <Switch
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              size="small"
            />

            <Typography
              sx={{
                fontSize: "16px",
                color: "#444",
              }}
            >
              Remember me
            </Typography>
          </Box>

          {/* Forgot Password */}
          <Typography
            sx={{
              fontSize: "16px",
              color: "#444",
              textDecoration: "underline",
              cursor: "pointer",
            }}
          >
            Forgot password?
          </Typography>
        </Box>

        {/* Login Button */}
        <Button
          fullWidth
          variant="contained"
          sx={{
            height: "42px",
            backgroundColor: "#222",
            color: "#fff",
            fontSize: "16px",
            fontWeight: 600,
            textTransform: "none",
            borderRadius: "6px",

            "&:hover": {
              backgroundColor: "#111",
            },
          }}
        >
          Login
        </Button>

        {/* OR */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            margin: "20px 0",
          }}
        >
          <Divider sx={{ flex: 1 }} />

          <Typography sx={{ color: "#444" }}>Or</Typography>

          <Divider sx={{ flex: 1 }} />
        </Box>

        {/* Facebook */}
        <Button
          fullWidth
          variant="contained"
          startIcon={<FacebookIcon />}
          sx={{
            height: "52px",
            marginBottom: "15px",
            backgroundColor: "#4267B2",
            textTransform: "none",
            fontSize: "16px",
            fontWeight: 600,
            borderRadius: "6px",

            "&:hover": {
              backgroundColor: "#365899",
            },
          }}
        >
          Login With Facebook
        </Button>

        {/* Google */}
        <Button
          fullWidth
          variant="contained"
          startIcon={<GoogleIcon />}
          sx={{
            height: "52px",
            marginBottom: "15px",
            backgroundColor: "#4285F4",
            textTransform: "none",
            fontSize: "16px",
            fontWeight: 600,
            borderRadius: "6px",

            "&:hover": {
              backgroundColor: "#357ae8",
            },
          }}
        >
          Login With Google
        </Button>

        {/* Mobile Number */}
        <Button
          fullWidth
          variant="contained"
          startIcon={<PhoneAndroidIcon />}
          sx={{
            height: "52px",
            backgroundColor: "#222",
            textTransform: "none",
            fontSize: "16px",
            fontWeight: 600,
            borderRadius: "6px",

            "&:hover": {
              backgroundColor: "#111",
            },
          }}
        >
          Login with Mobile Number
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default LoginModal;