import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import IconButton from '@mui/material/IconButton';
import Drawer from '@mui/material/Drawer';
import { useState } from 'react';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { Box, Typography } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import LogoElements from "../assets/LogoElements.png";

const navItems = [
    { label: "HOME", path: "/" },
    { label: "GALLERY", path: "/gallery" },
    { label: "ELEMENTS", path: "/elements" },
];

const DashboardFooter = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  function romanize (num: number) {
    if (!+num)
        return false;
    const digits = String(+num).split("");
    const key = ["","C","CC","CCC","CD","D","DC","DCC","DCCC","CM",
                 "","X","XX","XXX","XL","L","LX","LXX","LXXX","XC",
                 "","I","II","III","IV","V","VI","VII","VIII","IX"];
    let roman = "";
    let i = 3;
    while (i--) {
        const currentDigit = digits.pop() ?? "0";
        roman = (key[+currentDigit + (i * 10)] || "") + roman;
    }
    return Array(+digits.join("") + 1).join("M") + roman;
  }

  const navigate = useNavigate();
  const location = useLocation();

  return (
    <>
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sx={{'& .MuiDrawer-paper': {width: 280, maxWidth: '80vw', boxSizing: 'border-box', backgroundColor: '#000000', color: '#ffffff', padding: '32px 24px 24px',}}}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, pt: 2 }}>
          <Box component="header" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 3 }}>
            <Box sx={{ width: 56, display: 'flex', alignItems: 'center' }}>
              <img src={LogoElements} alt="Elements" style={{ width: '100%', height: 'auto', display: 'block' }} />
            </Box>
            <Box component="nav" aria-label="Primary navigation" sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
              {navItems.map((item) => {
                const current = location.pathname.toLowerCase() === '/' ? '/home' : location.pathname.toLowerCase();
                const target = item.path.toLowerCase() === '/' ? '/home' : item.path.toLowerCase();
                const isActive = current === target || current.startsWith(`${target}/`);
                return (
                  <Typography
                    key={item.label}
                    component="button"
                    type="button"
                    onClick={() => {navigate(item.path); setDrawerOpen(false);}}
                    sx={{all: 'unset', boxSizing: 'border-box', display: 'block', width: '90%', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500, color: isActive ? '#ffffff' : '#888888', borderBottom: isActive ? '1px solid #ffffff' : '1px solid #333333', padding: '20px 0', transition: 'color 0.2s, border-color 0.2s', '&:hover': { color: '#ffffff', borderColor: '#ffffff' }, '&:focus-visible': { outline: '2px solid #ffffff', outlineOffset: 4 }}}
                  >
                    {item.label}
                  </Typography>
                );
              })}
            </Box>
          </Box>
          <span style={{ fontSize: '14px', fontWeight: 500 }}>
            Elements//{romanize(new Date().getFullYear())}
          </span>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton
              aria-label="Instagram"
              color="inherit"
              component="a"
              href="https://www.instagram.com/matt._taylor._/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon />
            </IconButton>
            <IconButton
              aria-label="GitHub"
              color="inherit"
              component="a"
              href="https://github.com/Matt-1203"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon />
            </IconButton>
          </Box>
        </Box>
      </Drawer>
      <IconButton
        aria-label={drawerOpen ? 'Close footer menu' : 'Open footer menu'}
        aria-expanded={drawerOpen}
        onClick={() => setDrawerOpen((open) => !open)}
        sx={{position: 'fixed', right: 24, bottom: 24, zIndex: 1301, width: 56, height: 56, color: '#ffffff', backgroundColor: '#000000', '&:hover': { backgroundColor: '#222222' }}}
      >
        <MoreHorizIcon />
      </IconButton>
    </>
  );
};

export default DashboardFooter;