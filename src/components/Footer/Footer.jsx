import {
  Box,
  Typography,
  Button,
  Divider,
  IconButton,
} from '@mui/material';

import FacebookIcon from '@mui/icons-material/Facebook';
import YouTubeIcon from '@mui/icons-material/YouTube';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import MusicNoteIcon from '@mui/icons-material/MusicNote';

function Footer() {

  const productLinks = [
    'How It Works',
    'Features',
    'Compare SayAfter',
    'Download the app',
  ];

  const solutionLinks = [
    'Why Storytelling?',
    'For Parents',
    'For Grandparents',
    'For Couples',
    'For Families',
  ];

  const companyLinks = [
    'About',
    'Contact',
    'FAQs',
    'Blog',
  ];

  const familyLinks = [
    'Explore My Story',
  ];

  const legalLinks = [
    'Privacy Policy',
    'Terms of Service',
  ];

  return (
    <Box
      component="footer"
      sx={{
        height: {
          lg: '75vh',
          md: '75vh',
          sm: '120vh',
          xs: '150vh'
        },
        backgroundColor: '#2A2420',
        color: '#f2efed',
        display: 'flex',
        flexDirection: 'column',
        pt: {
          md: 10,
          sm: 5,
          xs: 5,
        },
        pb: 4,
        // border: '2px solid white',
        px: {
          xs: 2,
          sm: 5,
          md: 8,
          lg: 2,
        },
      }}
    >


      <Box
        sx={{
          // border: '2px solid green',
          height: '80%',
          display: 'flex',
          justifyContent: 'space-between',
          flexDirection: {
            xs: 'column',
            md: 'row',
          },
        }}
      >

        {/* box 1 */}

        <Box
          sx={{
            // border: '2px solid red',
            display: 'flex',
            flexDirection: 'column',
            width: {
              md: '35%',
              lg: '30%'
            }

          }}
        >

          {/* LOGO */}

          <Box
            component="img"
            src={`sayafterLogowhite.svg`}
            alt="SayAfter"
            sx={{
              width: {
                md: 110,
                xs: 80,

              },
              height: 'auto',
              mb: 2,
            }}
          />

          {/* DESCRIPTION */}

          <Typography
            sx={{
              // border: '2px solid red',
              fontSize: {
                lg: '15px',
              },
              lineHeight: 1.8,
              textAlign: 'left',
              color: '#9f8d81',
            }}
          >
            The family storytelling app. Turn your photos into meaningful
            stories your family can relive for generations.
          </Typography>


          {/* SOCIAL MEDIA*/}

          <Box
            sx={{
              // border: '2px solid red',
              display: 'flex',
              gap: 1,
              mt: 3,
              maxWidth: 250,
            }}
          >
            <IconButton
              href="#"
              target="_blank"
              sx={{
                color: '#9f8d81',

                '&:hover': {
                  color: '#ce8c68',
                  backgroundColor: 'transparent',
                },
              }}
            >
              <FacebookIcon />
            </IconButton>

            <IconButton
              href="https://www.youtube.com/@sayafterapp"
              target="_blank"
              sx={{
                color: '#9f8d81',

                '&:hover': {
                  color: '#ce8c68',
                  backgroundColor: 'transparent',
                },
              }}
            >
              <YouTubeIcon />
            </IconButton>

            <IconButton
              href="https://www.instagram.com/say_after"
              target="_blank"
              sx={{
                color: '#9f8d81',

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
              target="_blank"
              sx={{
                color: '#9f8d81',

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
              target="_blank"
              sx={{
                color: '#9f8d81',

                '&:hover': {
                  color: '#ce8c68',
                  backgroundColor: 'transparent',
                },
              }}
            >
              <LinkedInIcon />
            </IconButton>

          </Box>

          {/* TRUSTPILOT*/}
          <Box
            sx={{
              mt: 2,
              maxWidth: 250,
              border: '2px solid #5d5d5d',
              borderRadius: '10px'
            }}
          >
            <Button
              component="a"
              // href="https://uk.trustpilot.com/review/sayafter.app?utm_medium=trustbox&utm_source=TrustBoxReviewCollector"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                p: 1,
                display: 'flex',
                flexDirection: 'column',
                // border: '2px solid red',
                color: '#9f8d81',
                backgroundColor: '#9a9a9a1b',
                textTransform: 'none',

                '&:hover': {
                  borderColor: '#00B67A',
                  boxShadow: '0px 4px 10px rgba(33, 153, 113, 0.41)',
                },
              }}
            >
              <Typography
                sx={{
                  fontSize: '17px',
                  fontWeight: 700,
                  color: '#f2efed',
                }}
              >
                Review us on <span style={{ color: '#00B67A' }} > ★ </span>Trustpilot
              </Typography>
            </Button>
          </Box>
        </Box>

        {/* box2 */}
        <Box sx={{
          // border: '2px solid yellow',
          display: 'flex',
          flexDirection: {
            xs: 'column',
            sm: 'row',
            md: 'row',
          },
          justifyContent: 'space-around',
          height: {
            xs: '60%',
            sm: '50%',
            md: '100%'
          },
          width: {
            lg: '70%',
            md: '65%',
            sm: '100%',
            xs: '100%',

          }
        }}>

          {/* box 2.1 */}
          <Box
            sx={{
              display: 'flex',
              // justifyContent: 'space-around',
              gap: {
                lg: 8,
                md: 3,
                sm: 5,
                xs: 12,
              },
              // border: '2px solid pink',
              width: {
                md: '50%',
                lg: '50%',
                sm: '50%',
                xs: '100%',
              }

            }}>

            {/*  PRODUCT */}
            <Box sx={{
              // border: '2px solid red',
              width: '45%'
            }}>
              <Typography
                sx={{
                  fontWeight: 700,
                  mb: 2,
                  fontSize: '16px',
                  display: 'flex'
                }}
              >
                Product
              </Typography>

              {productLinks.map((item) => (

                <Button
                  key={item}
                  sx={{
                    display: 'block',
                    color: '#9f8d81',
                    textTransform: 'none',
                    padding: '5px 0',
                    minWidth: 0,

                    '&:hover': {
                      color: '#ce8c68',
                      backgroundColor: 'transparent',
                    },
                  }}
                >
                  {item}
                </Button>

              ))}

            </Box>

            {/* SOLUTION  */}
            <Box sx={{
              // border: '2px solid red',
              width: '45%',
              textAlign: 'left'
            }}>

              <Typography
                sx={{
                  fontWeight: 700,
                  mb: 2,
                  fontSize: '16px',
                  display: 'flex'
                }}
              >
                Solution
              </Typography>

              {solutionLinks.map((item) => (

                <Button
                  key={item}
                  sx={{
                    display: 'block',
                    color: '#9f8d81',
                    textTransform: 'none',
                    padding: '5px 0',
                    minWidth: 0,

                    '&:hover': {
                      color: '#ce8c68',
                      backgroundColor: 'transparent',
                    },
                  }}
                >
                  {item}
                </Button>

              ))}

            </Box>

          </Box>

          {/* box 2.2 */}

          <Box sx={{
            // border: '2px solid pink',
            display: 'flex',
            gap: {
              lg: 8,
              md: 3,
              sm: 5,
              xs: 12,
            },
            // justifyContent: 'space-around',
            width: {
              md: '50%',
              lg: '50%',
              sm: '50%',
              xs: '100%',
            }
          }}
          >

            {/* COMPANY */}

            <Box sx={{
              // border: '2px solid red',
              width: '45%',
              textAlign: 'left'
            }}>

              <Typography
                sx={{
                  fontWeight: 700,
                  mb: 2,
                  fontSize: '16px',
                  display: 'flex'
                }}
              >
                Company
              </Typography>

              {companyLinks.map((item) => (

                <Button
                  key={item}
                  sx={{
                    display: 'block',
                    color: '#9f8d81',
                    textTransform: 'none',
                    padding: '5px 0',
                    minWidth: 0,

                    '&:hover': {
                      color: '#ce8c68',
                      backgroundColor: 'transparent',
                    },
                  }}
                >
                  {item}
                </Button>

              ))}

            </Box>


            {/* FAMILY  */}

            <Box sx={{
              // border: '2px solid red',
              width: '45%',
              textAlign: 'left'
            }}>

              <Typography
                sx={{
                  fontWeight: 700,
                  mb: 2,
                  fontSize: '16px',
                  display: 'flex'
                }}
              >
                Family
              </Typography>

              {familyLinks.map((item) => (

                <Button
                  key={item}
                  sx={{
                    display: 'block',
                    color: '#9f8d81',
                    textTransform: 'none',
                    padding: '5px 0',
                    minWidth: 0,

                    '&:hover': {
                      color: '#ce8c68',
                      backgroundColor: 'transparent',
                    },
                  }}
                >
                  {item}
                </Button>

              ))}

            </Box>
          </Box>




        </Box>

      </Box>



      <Divider
        sx={{
          my: 5,
          borderColor: '#d5c0aa40',
        }}
      />


      {/*BOTTOM */}

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 2,

          flexDirection: {
            xs: 'column',
            sm: 'row',
          },
        }}
      >

        {/* COPYRIGHT */}

        <Typography
          sx={{
            fontSize: '13px',
            color: '#9f8d81',
            textAlign: {
              xs: 'center',
              sm: 'left',
            },
          }}
        >
          Copyright 2026 © SayAfter®, All rights reserved.
          Everything you create will always belong to your family.
        </Typography>


        {/* PRIVACY TERMS */}

        <Box
          sx={{
            display: 'flex',
            gap: 1,
          }}
        >

          {legalLinks.map((item) => (

            <Button
              key={item}
              sx={{
                color: '#9f8d81',
                textTransform: 'none',
                padding: '5px 8px',
                minWidth: 0,

                '&:hover': {
                  color: '#ce8c68',
                  backgroundColor: 'transparent',
                },
              }}
            >
              {item}
            </Button>

          ))}

        </Box>

      </Box>

    </Box>
  );
}

export default Footer;