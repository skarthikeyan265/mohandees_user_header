import {
  Box,
  Typography,
  Button,
  Avatar,
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Divider,
  TextField,
  InputAdornment,
  useMediaQuery,
} from "@mui/material";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import { useTheme } from "@mui/material/styles";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useRoleAccess } from "../hooks/useRoleAccess";

/* ----------------------------------
   ROLE → PROFILE MENU CONFIG
---------------------------------- */
type ProfileMenuItem = {
  label: string;
  danger?: boolean;
};

const profileMenus: ProfileMenuItem[] = [
  { label: "View Profile" },
  { label: "Settings" },
  { label: "Logout", danger: true },
];

const Header = () => {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));

  const [profileAnchor, setProfileAnchor] = useState<null | HTMLElement>(null);
  const [roleAnchor, setRoleAnchor] = useState<null | HTMLElement>(null);
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);

  const { auth } = useAuth();

  const roles = auth?.user?.categories || [];
  const userName = auth?.user?.name || "User";

  const [activeRole, setActiveRole] = useState("");
  const [activeRoleId, setActiveRoleId] = useState("");

  const [activeMenu, setActiveMenu] = useState("Dashboard");

  const menus = useRoleAccess(activeRoleId);
  const hasNotification = true;

  useEffect(() => {
    if (Array.isArray(roles) && roles[0]?.id) {
      setActiveRole(roles[0].name || "");
      setActiveRoleId(roles[0].id || "");
    }
  }, [roles]);

  useEffect(() => {
    setProfileAnchor(null);
    setRoleAnchor(null);
    setMenuAnchor(null);
  }, [isSmall]);

  /* ======================================================
     SMALL SCREEN HEADER (FIXED PROFILE MENU)
  ====================================================== */
  if (isSmall) {
    return (
      <Box sx={{ width: "100%" }}>
        <Box
          sx={{
            py: 2,
            px: 2,
            background: "linear-gradient(90deg, #6f2b27 0%, #833734 45%)",
            boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
          }}
        >
          {/* ---------------- ROW 1 ---------------- */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Avatar sx={{ bgcolor: "#E49B47", width: 34, height: 34 }}>
                M
              </Avatar>
              <Typography fontSize={14} fontWeight={600} color="#fff">
                Mohandees
              </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              {/* <IconButton
                disableRipple
                sx={{ color: "#fff" }}
                onClick={() => setIsSearchOpen((v) => !v)}
              >
                {isSearchOpen ? <CloseIcon /> : <SearchIcon />}
              </IconButton> */}

              <IconButton
                disableRipple
                sx={{
                  color: "#fff",
                  position: "relative",
                  "&:focus": {
                    border: "none",
                    outline: "none",
                  },
                  ...(hasNotification && {
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      inset: -6,
                      borderRadius: "50%",
                      backgroundColor: "#ffffff59",
                      animation: "pulse 0.9s infinite",
                    },
                  }),
                  "@keyframes pulse": {
                    "0%": { transform: "scale(0.5)", opacity: 0.6 },
                    "70%": { transform: "scale(0.8)", opacity: 0 },
                    "100%": { transform: "scale(0.5)", opacity: 0 },
                  },
                }}
              >
                <Badge
                  variant="dot"
                  invisible={!hasNotification}
                  sx={{
                    "& .MuiBadge-badge": {
                      bgcolor: "#EF4444",
                      top: 6,
                      right: 6,
                    },
                  }}
                >
                  <NotificationsNoneIcon />
                </Badge>
              </IconButton>

              <Avatar
                sx={{ bgcolor: "#E49B47", width: 30, height: 30 }}
                onClick={(e) => setProfileAnchor(e.currentTarget)}
              >
                D
              </Avatar>
            </Box>
          </Box>

          {/* ---------------- SEARCH ---------------- */}
          {/* {isSearchOpen && (
            <Box sx={{ mt: 1 }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Search"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    color: "#fff",
                    bgcolor: "rgba(255,255,255,0.18)",
                    "& fieldset": { border: "none" },
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: "#fff" }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>
          )} */}

          {/* ---------------- ROW 2 ---------------- */}
          <Box
            sx={{
              mt: 1.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid #ffffff38",
              pt: 1,
            }}
          >
            {/* 🍔 LEFT SIDE BURGER */}
            <IconButton
              disableRipple
              onClick={(e) => setMenuAnchor(e.currentTarget)}
              sx={{
                color: "#fff",
                bgcolor: "rgba(255,255,255,0.18)",
                borderRadius: 2,
                "&:hover": { bgcolor: "rgba(255,255,255,0.22)" },
                "&:focus": {
                  border: "none",
                  outline: "none",
                },
              }}
            >
              <MenuIcon />
            </IconButton>

            {/* ROLE DROPDOWN */}
            <Button
              disableRipple
              onClick={(e) => setRoleAnchor(e.currentTarget)}
              endIcon={<KeyboardArrowDownIcon sx={{ color: "#fff" }} />}
              sx={{
                fontSize: 12,
                color: "#fff",
                bgcolor: "rgba(255,255,255,0.18)",
                borderRadius: 2,
                "&:hover": {
                  bgcolor: "rgba(255,255,255,0.18)",
                },
                "&:focus": {
                  bgcolor: "rgba(255,255,255,0.18)",
                  border: "none",
                  outline: "none",
                },
              }}
            >
              {activeRole}
            </Button>
          </Box>
        </Box>

        {/* 🍔 BURGER MENU */}
        <Menu
          anchorEl={menuAnchor}
          open={Boolean(menuAnchor)}
          onClose={() => setMenuAnchor(null)}
          sx={{
            mt: 1,
          }}
        >
          {(menus || []).map((m) => (
            <MenuItem key={`${m}-menu`} onClick={() => setMenuAnchor(null)}>
              {m}
            </MenuItem>
          ))}
        </Menu>

        {/* ROLE MENU */}
        <Menu
          anchorEl={roleAnchor}
          open={Boolean(roleAnchor)}
          onClose={() => setRoleAnchor(null)}
          sx={{
            mt: 1,
          }}
        >
          {roles.map((role) => (
            <MenuItem
              key={role.id}
              selected={role.name === activeRole}
              onClick={() => {
                setActiveRole(role.name);
                setActiveRoleId(role.id);
                setRoleAnchor(null);
              }}
            >
              {role.name}
            </MenuItem>
          ))}
        </Menu>

        {/* PROFILE MENU */}
        <Menu
          anchorEl={profileAnchor}
          open={Boolean(profileAnchor)}
          onClose={() => setProfileAnchor(null)}
          sx={{
            mt: 1,
          }}
        >
          {profileMenus.map((item, i) => (
            <MenuItem
              key={i}
              sx={{ color: item.danger ? "#DC2626" : "inherit" }}
              onClick={() => setProfileAnchor(null)}
            >
              {item.label}
            </MenuItem>
          ))}
        </Menu>
      </Box>
    );
  }

  /* ======================================================
     LARGE / MEDIUM SCREEN HEADER (ORIGINAL DESIGN)
  ====================================================== */

  return (
    <Box sx={{ mb: 2, width: "100%" }}>
      {/* ================= HEADER ================= */}
      <Box
        sx={{
          py: 2,
          background: "linear-gradient(90deg, #833734, #833720)",
          boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
        }}
      >
        <Box sx={{ px: 3 }}>
          {/* ================= ROW 1 ================= */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* LEFT – LOGO */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Avatar sx={{ bgcolor: "#E49B47", width: 40, height: 40 }}>
                M
              </Avatar>
              <Typography fontSize={18} fontWeight={600} color="#fff">
                Mohandees
              </Typography>
            </Box>

            {/* RIGHT – NOTIFICATION + PROFILE */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
              <Button
                disableRipple
                onClick={(e) => setRoleAnchor(e.currentTarget)}
                endIcon={<KeyboardArrowDownIcon sx={{ color: "#fff" }} />}
                sx={{
                  textTransform: "none",
                  fontSize: 14,
                  px: 2,
                  height: 40,
                  borderRadius: 2,
                  bgcolor: "rgba(255,255,255,0.18)",
                  color: "#fff",
                  "&:hover": {
                    bgcolor: "rgba(255,255,255,0.25)",
                  },
                  "&:focus": {
                    border: "none",
                    outline: "none",
                  },
                }}
              >
                {activeRole}
              </Button>
              {/* NOTIFICATION */}
              <IconButton
                disableRipple
                sx={{
                  color: "#fff",
                  position: "relative",
                  overflow: "visible",
                  "&:focus": { outline: "none" },
                  ...(hasNotification && {
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      inset: -6,
                      borderRadius: "50%",
                      backgroundColor: "rgba(255,255,255,0.35)",
                      animation: "notifPulse 0.9s infinite",
                      zIndex: 0,
                    },
                  }),

                  /* 🎯 KEYFRAMES */
                  "@keyframes notifPulse": {
                    "0%": {
                      transform: "scale(0.5)",
                      opacity: 0.6,
                    },
                    "70%": {
                      transform: "scale(0.8)",
                      opacity: 0,
                    },
                    "100%": {
                      transform: "scale(0.5)",
                      opacity: 0,
                    },
                  },
                }}
              >
                <Badge
                  variant="dot"
                  invisible={!hasNotification}
                  sx={{
                    "& .MuiBadge-badge": {
                      bgcolor: "#EF4444",
                      top: 6,
                      right: 6,
                      zIndex: 2,
                    },
                  }}
                >
                  <NotificationsNoneIcon
                    sx={{
                      position: "relative",
                      zIndex: 2,
                    }}
                  />
                </Badge>
              </IconButton>

              {/* PROFILE */}
              <Box
                onClick={(e) => setProfileAnchor(e.currentTarget)}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.4,
                  cursor: "pointer",
                  px: 1.2,
                  py: 0.6,
                  borderRadius: 2,
                  "&:hover": {
                    bgcolor: "rgba(255,255,255,0.25)",
                  },
                }}
              >
                <Avatar sx={{ bgcolor: "#E49B47", width: 34, height: 34 }}>
                  {userName ? userName.charAt(0) : "U"}
                </Avatar>
                <Typography fontSize={14} fontWeight={500} color="#fff">
                  {userName}
                </Typography>
                <KeyboardArrowDownIcon sx={{ color: "#fff", fontSize: 18 }} />
              </Box>
            </Box>
          </Box>

          {/* ================= PROFILE MENU ================= */}
          <Menu
            anchorEl={profileAnchor}
            open={Boolean(profileAnchor)}
            onClose={() => setProfileAnchor(null)}
            sx={{ mt: 1 }}
          >
            {profileMenus.map((item, index) => (
              <MenuItem
                key={index}
                onClick={() => setProfileAnchor(null)}
                sx={{
                  color: item.danger ? "#dc2626" : "inherit",

                  "&:hover": {
                    bgcolor: item.danger ? "#f0cece" : "#0000000a",
                  },

                  "&.Mui-focusVisible": {
                    bgcolor: item.danger ? "#f0cece" : "#0000000a",
                  },
                }}
              >
                {item.label}
              </MenuItem>
            ))}
          </Menu>

          {/* ================= ROLE MENU ================= */}
          <Menu
            anchorEl={roleAnchor}
            open={Boolean(roleAnchor)}
            onClose={() => setRoleAnchor(null)}
            sx={{ mt: 1 }}
          >
            {roles.map((role) => (
              <MenuItem
                key={role.id}
                selected={role.name === activeRole}
                onClick={() => {
                  setActiveRole(role.name);
                  setActiveRoleId(role.id);
                  setRoleAnchor(null);
                }}
              >
                {role.name}
              </MenuItem>
            ))}
          </Menu>

          {/* ================= ROW 2 ================= */}
          <Box
            sx={{
              mt: 1.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid #ffffff38",
              pt: 1,
            }}
          >
            {/* LEFT – MENUS */}
            <Box sx={{ display: "flex", gap: 1 }}>
              {(menus || []).map((item) => (
                <Button
                  key={item}
                  disableRipple
                  onClick={() => setActiveMenu(item)}
                  sx={{
                    textTransform: "none",
                    fontSize: 14,
                    fontWeight: activeMenu === item ? 600 : 500,
                    color: activeMenu === item ? "#fff" : "#f1f1f191",
                    px: 2,
                    borderRadius: 2,
                    bgcolor: activeMenu === item ? "#ffffff38" : "transparent",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      transform: "translateY(-3px)",
                      bgcolor:
                        activeMenu === item
                          ? "rgba(255,255,255,0.22)"
                          : "transparent",
                    },
                    "&:focus": {
                      border: "none",
                      outline: "none",
                    },
                  }}
                >
                  {item}
                </Button>
              ))}
            </Box>

            {/* RIGHT – ROLE + SEARCH */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
              {/* ROLE */}

              {/* SEARCH */}
              {/* <TextField
                size="small"
                placeholder="Search"
                sx={{
                  width: 300,
                  "& .MuiOutlinedInput-root": {
                    color: "#fff",
                    borderRadius: 2,
                    bgcolor: "#ffffff2e",
                    "& fieldset": { border: "none" },
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: "#fff" }} />
                    </InputAdornment>
                  ),
                }}
              /> */}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Header;
