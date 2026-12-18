import {
  Box,
  Container,
  Grid,
  Typography,
  Stack,
  IconButton,
  Divider,
  Button,
} from '@mui/material';

import FacebookIcon from '@mui/icons-material/Facebook';
import YouTubeIcon from '@mui/icons-material/YouTube';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import MusicNoteIcon from '@mui/icons-material/MusicNote';

function Footer() {
  const footerLinks = {
    Product: [
      { label: 'How It Works', href: '#' },
      { label: 'Features', href: '#' },
      { label: 'Compare SayAfter', href: '#' },
      { label: 'Download the app', href: '#' },
    ],

    Solution: [
      { label: 'Why Storytelling?', href: '#' },
      { label: 'For Parents', href: '#' },
      { label: 'For Grandparents', href: '#' },
      { label: 'For Couples', href: '#' },
      { label: 'For Families', href: '#' },
    ],

    Company: [
      { label: 'About', href: '#' },
      { label: 'Contact', href: '#' },
      { label: 'FAQs', href: '#' },
      { label: 'Blog', href: '#' },
    ],

    Family: [
      { label: 'Explore My Story', href: '#' },
    ],
  };

  return (
    <Container maxWidth="xl"
      sx={{
        backgroundColor: '#2A2420', pb: 7,
        pt: {
          xs: 6,
          sm: 7,
          md: 10,
        },
      }}>

      <Grid
        container
        spacing={{
          xs: 5,
          md: 4,
          lg: 6,
        }}
      >
        {/* grid 1*/}
        <Grid
          size={{
            xs: 12,
            md: 4,
          }}
        >
          <Stack
            alignItems="flex-start"
            spacing={2}
          >
            {/* Logo */}
            <Box
              component="img"
              src={`sayafterLogowhite.svg`}
              alt="SayAfter"
              sx={{
                width: {
                  xs: 80,
                  sm: 90,
                  md: 110,
                },
                height: 'auto',
              }}
            />

            {/* Description */}
            <Typography
              sx={{
                textAlign: 'left',
                maxWidth: 380,
                fontSize: {
                  xs: '14px',
                  md: '15px',
                },
                lineHeight: 1.8,
                color: '#9f8d81',
              }}
            >
              The family storytelling app. Turn your photos into
              meaningful stories your family can relive for generations.
            </Typography>

            {/* SOCIAL LINKS */}
            <Stack
              direction="row"
              spacing={0.8}
            >
              <IconButton
                href="#"
                aria-label="Facebook"
                sx={{
                  border:'1px solid #dfdddc4b',
                  color: '#dfdddc',
                  '&:hover': {
                    color: '#ce8c68',
                    backgroundColor: 'transparent',
                  },
                }}
              >
                <FacebookIcon />
              </IconButton>

              <IconButton
                href="#"
                aria-label="YouTube"
                sx={{
                  border:'1px solid #dfdddc4b',
                  color: '#dfdddc',
                  '&:hover': {
                    color: '#ce8c68',
                    backgroundColor: 'transparent',
                  },
                }}
              >
                <YouTubeIcon />
              </IconButton>

              <IconButton
                href="#"
                aria-label="Instagram"
                sx={{
                  border:'1px solid #dfdddc4b',
                  color: '#dfdddc',
                  '&:hover': {
                    color: '#ce8c68',
                    backgroundColor: 'transparent',
                  },
                }}
              >
                <InstagramIcon />
              </IconButton>

              <IconButton
                href="#"
                aria-label="TikTok"
                sx={{
                  border:'1px solid #dfdddc4b',
                  color: '#dfdddc',
                  '&:hover': {
                    color: '#ce8c68',
                    backgroundColor: 'transparent',
                  },
                }}
              >
                <MusicNoteIcon />
              </IconButton>

              <IconButton
                href="#"
                aria-label="LinkedIn"
                sx={{
                  border:'1px solid #dfdddc4b',
                  color: '#dfdddc',
                  '&:hover': {
                    color: '#ce8c68',
                    backgroundColor: 'transparent',
                  },
                }}
              >
                <LinkedInIcon />
              </IconButton>
            </Stack>

            {/* TRUSTPILOT */}
            <Box
              sx={{
                border: '2px solid #5d5d5d',
                borderRadius: '10px',
                width: 'fit-content',
                maxWidth: '100%',
              }}
            >
              <Button
                sx={{
                  p: 1.2,
                  color: '#9f8d81',
                  backgroundColor: '#9a9a9a1b',
                  textTransform: 'none',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    backgroundColor: '#9a9a9a1b',
                    transform: 'translateY(-2px)',
                    boxShadow:
                      '0px 4px 10px rgba(33, 153, 113, 0.41)',
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: {
                      xs: '14px',
                      sm: '15px',
                      md: '17px',
                    },
                    fontWeight: 700,
                    color: '#f2efed',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Review us on <Box component="span" sx={{ color: '#00B67A' }}> ★</Box> Trustpilot
                </Typography>
              </Button>
            </Box>
          </Stack>
        </Grid>

        {/* grid 2 */}
        <Grid
          size={{
            xs: 12,
            md: 8,
          }}
          container
          spacing={{
            xs: 4,
            sm: 1,
            md: 0,
          }}
        >
          {Object.entries(footerLinks).map(
            ([category, links]) => (
              <Grid
                key={category}
                size={{
                  xs: 6,
                  sm: 3,
                }}
              >
                {/* CATEGORY */}
                <Typography
                  sx={{
                    textAlign: 'left',
                    fontWeight: 700,
                    mb: 2,
                    fontSize: '16px',
                    color: '#f2efed',
                  }}
                >
                  {category}
                </Typography>

                <Stack spacing={0.5}>
                  {links.map((link) => (
                    <Button
                      key={link.label}
                      component="a"
                      href={link.href}
                      sx={{
                        justifyContent: 'flex-start',
                        px: 0,
                        color: '#9f8d81',
                        textTransform: 'none',
                        minWidth: 0,
                        fontSize: '14px',
                        textAlign: 'left',

                        '&:hover': {
                          color: '#ce8c68',
                          backgroundColor: 'transparent',
                        },
                      }}
                    >
                      {link.label}
                    </Button>
                  ))}
                </Stack>
              </Grid>
            )
          )}

        </Grid>
      </Grid>

      {/* DIVIDER */}
      <Divider
        sx={{
          my: {
            xs: 4,
            md: 5,
          },
          borderColor: '#d5c0aa40',
        }}
      />

      {/* BOTTOM SECTION */}
      <Stack
        spacing={2}
        sx={{ justifyContent: 'space-between' }}
        direction={{
          xs: 'column',
          sm: 'row',
        }}>

        <Typography
          sx={{
            fontSize: '13px',
            lineHeight: 1.7,
            color: '#9f8d81',
          }}
        >
          Copyright 2026 © SayAfter®, All rights reserved.
          Everything you create will always belong to your family.
        </Typography>

        <Stack direction="row" sx={{ justifyContent: 'center' }}>
          <Button
            component="a"
            href="#"
            sx={{
              color: '#9f8d81',
              textTransform: 'none',
              fontSize: '13px',

              '&:hover': {
                color: '#ce8c68',
                backgroundColor: 'transparent',
              },
            }}
          >
            Privacy Policy
          </Button>

          <Button
            component="a"
            href="#"
            sx={{
              color: '#9f8d81',
              textTransform: 'none',
              fontSize: '13px',

              '&:hover': {
                color: '#ce8c68',
                backgroundColor: 'transparent',
              },
            }}
          >
            Terms of Service
          </Button>
        </Stack>
      </Stack>
    </Container>
  );
}

export default Footer;