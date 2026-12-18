import React from 'react';
import { useRef, useState, useEffect } from 'react';
import {
    Box,
    Button,
    Card,
    CardMedia,
    Container,
    Stack,
    Typography,
    IconButton,
    Grid,
    TextField,
    InputAdornment,
} from "@mui/material";
import PhotoLibraryOutlinedIcon from '@mui/icons-material/PhotoLibraryOutlined';
import VideoLibraryOutlinedIcon from '@mui/icons-material/VideoLibraryOutlined';
import GraphicEqOutlinedIcon from '@mui/icons-material/GraphicEqOutlined';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import StarOutlinedIcon from '@mui/icons-material/StarOutlined';

import {
    VolumeUp,
    VolumeOff,
    PlayArrow,
    Pause,
} from "@mui/icons-material";


function Home() {

    const audioRef = useRef(null);

    const [playingIndex, setPlayingIndex] = useState(null);
    const [activeApproach, setActiveApproach] = useState(0);
    const [activePrompt, setActivePrompt] = useState(1);
    const [activeCategory, setActiveCategory] = useState('All');
    const [isFlipping, setIsFlipping] = useState(false);
    const [nextPrompt, setNextPrompt] = useState(1);
    const [activeStoryteller, setActiveStoryteller] = useState(0);


    /* =========================
       HERO AUDIO
    ========================= */

    const toggleAudio = (index, audio) => {

        if (playingIndex === index) {

            audioRef.current.pause();
            audioRef.current.currentTime = 0;

            setPlayingIndex(null);

        } else {

            audioRef.current.src = audio;
            audioRef.current.load();

            audioRef.current.play();

            setPlayingIndex(index);
        }
    };


    /* =========================
       HERO IMAGES
    ========================= */

    const images = [
        {
            image: './sayafter1.png',
            title: '1968 · Family Memories',
            audio: './audio.wav',
        },
        {
            image: './sayafter2.png',
            title: '2005 · The First Time I Held You',
            audio: './audio.wav',
        },
        {
            image: './sayafter3.png',
            title: '2011 · That Cuddle',
            audio: './audio.wav',
        },
    ];


    /* =========================
       STORIES
    ========================= */

    const stories = [
        {
            number: '01',
            title: 'Who was there?',
            description:
                'The names, faces, and family connections behind every memory.',
        },

        {
            number: '02',
            title: 'What happened',
            description:
                'Preserve the moments and memories behind every photo and video.',
        },

        {
            number: '03',
            title: 'How did it feel?',
            description:
                'Capture the emotions and stories that make memories unforgettable.',
        },
    ];


    /* =========================
       CATEGORIES
    ========================= */

    const categories = [
        'All',
        'Weddings & Romance',
        'Childhood & Family',
        'Grandparents & Elders',
        'Funny & Humour',
        'Holidays & Traditions',
    ];


    /* =========================
       PROMPTS
    ========================= */

    const prompts = [
        {
            category: 'WEDDINGS & ROMANCE',
            question:
                'What is the funniest thing that happened at your wedding?',
            tip:
                'Think about unexpected speeches, dance floor mishaps, or runaway ring bearers!',
        },

        {
            category: 'WEDDINGS & ROMANCE',
            question:
                'What is the funniest thing that happened at your wedding?',
            tip:
                'Think about unexpected speeches, dance floor mishaps, or runaway ring bearers!',
        },

        {
            category: 'CHILDHOOD & FAMILY',
            question:
                'What was your favourite childhood meal that your parents or grandparents cooked?',
            tip:
                'Mention the aroma, the ingredients, and special Sunday dinners.',
        },

        {
            category: 'GRANDPARENTS & ELDERS',
            question:
                'What is the best piece of advice your grandmother or grandfather ever gave you?',
            tip:
                'Share how their wisdom helped shape a decision later in your life.',
        },

        {
            category: 'FUNNY & HUMOUR',
            question:
                'What was the most hilarious family holiday mishap that everyone still laughs about?',
            tip:
                'Wrong turns, lost luggage, or unexpected weather adventures!',
        },

        {
            category: 'HOLIDAYS & TRADITIONS',
            question:
                'What special family holiday tradition do you cherish the most?',
            tip:
                'Whether it is baking, decorating, or storytelling by the fire.',
        },
    ];


    /* =========================
       SHUFFLE PROMPT
    ========================= */

    const shufflePrompt = () => {

        if (isFlipping) return;

        let randomIndex;

        do {
            randomIndex =
                Math.floor(Math.random() * (prompts.length - 1)) + 1;
        } while (randomIndex === activePrompt);

        setNextPrompt(randomIndex);

        setIsFlipping(true);

        setTimeout(() => {
            setActivePrompt(randomIndex);
        }, 900);

        setTimeout(() => {
            setIsFlipping(false);
        }, 900);
    };



    //    CAMERA ROLL AUDIO RECORDING

    const voiceAudioRef = useRef(null);
    const voiceWaveRef = useRef(null);

    const [voiceIsPlaying, setVoiceIsPlaying] = useState(false);
    const [voiceCurrentTime, setVoiceCurrentTime] = useState(0);
    const [voiceDuration, setVoiceDuration] = useState(0);

    /* PLAY / PAUSE */
    const voiceToggleAudio = () => {
        if (!voiceAudioRef.current) return;

        if (voiceIsPlaying) {
            voiceAudioRef.current.pause();
            setVoiceIsPlaying(false);
        } else {
            voiceAudioRef.current.play();
            setVoiceIsPlaying(true);
        }
    };

    /* TIME UPDATE */
    const voiceHandleTimeUpdate = () => {
        if (!voiceAudioRef.current) return;

        setVoiceCurrentTime(
            voiceAudioRef.current.currentTime
        );
    };

    /* AUDIO DURATION */
    const voiceHandleLoadedMetadata = () => {
        if (!voiceAudioRef.current) return;

        setVoiceDuration(
            voiceAudioRef.current.duration
        );
    };

    /* AUDIO END */
    const voiceHandleEnded = () => {
        setVoiceIsPlaying(false);
        setVoiceCurrentTime(0);

        if (voiceAudioRef.current) {
            voiceAudioRef.current.currentTime = 0;
        }
    };

    /* FORMAT TIME */
    const voiceFormatTime = (time) => {
        if (!time || isNaN(time)) {
            return '0:00';
        }

        const minutes = Math.floor(time / 60);

        const seconds = Math.floor(time % 60)
            .toString()
            .padStart(2, '0');

        return `${minutes}:${seconds}`;
    };

    /* WAVEFORM CLICK */
    const voiceHandleWaveClick = (event) => {
        if (!voiceWaveRef.current || !voiceAudioRef.current) return;

        if (!voiceDuration) return;

        const rect =
            voiceWaveRef.current.getBoundingClientRect();

        const clickPosition =
            event.clientX - rect.left;

        const percentage =
            clickPosition / rect.width;

        const newTime =
            percentage * voiceDuration;

        voiceAudioRef.current.currentTime = newTime;

        setVoiceCurrentTime(newTime);
    };

    //  storytellers

    const storytellers = [
        {
            title: 'Smart Story Prompts',
            description:
                'Gentle prompts help uncover the stories, memories and moments behind every photo.',
        },
        {
            title: 'Voice Recording',
            description:
                'Record your voice and preserve personal memories in your own words.',
        },
        {
            title: 'Story Chapters',
            description:
                "Organise memories into meaningful chapters that tell your family's story.",
        },
        {
            title: 'Family Storytelling',
            description:
                "Bring your family's memories together and create stories to share for generations.",
        },
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveStoryteller((prev) => {
                return (prev + 1) % storytellers.length;
            });
        }, 4000);

        return () => clearInterval(interval);
    }, []);


    //  built on trust

    const trustData = [
        {
            title: 'Private by Design',
            description:
                'Every family story stays private and is shared only with the people you choose.',
            icon: <PhotoLibraryOutlinedIcon />,
            bg: '#EADBD8',
            border: '#D4C0BC',
            iconColor: '#804200',
        },
        {
            title: 'Family Ownership',
            description:
                "You own every photo, video and story. They're always yours to share with the people who matter most.",
            icon: <VideoLibraryOutlinedIcon />,
            bg: '#DDECF4',
            border: '#AFD1E1',
            iconColor: '#046EA8',
        },
        {
            title: 'Protected for the Future',
            description:
                "Secure storage keeps your family's memories and stories protected for years to come.",
            icon: <GraphicEqOutlinedIcon />,
            bg: '#E0EDE3',
            border: '#B8D2C0',
            iconColor: '#0E7A2D',
        },
    ];

    //storyteller guide 

    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchArticle, setSearchArticle] = useState('');

    const articles = [
        {
            id: 1,
            image:`guide1.jpeg`,
            category: 'Memory Sharing',
            readTime: '1 Min Read',
            title: "Why Grandmothers' Voices are the Most Precious Family Heirloom",
            description:
                "Photographs capture a moment in time visually, but audio recordings capture the unique cadence, warmth, and emotion of a grandmother's voice.",
        },
        {
            id: 2,
            image: `guide2.jpeg`,
            category: 'Storytelling Tips',
            readTime: '1 Min Read',
            title: 'How to Interview Your Parents Without Making It Weird',
            description:
                "Discover natural conversation starters to ask your parents about their early lives without making it feel like a formal interrogation.",
        },
        {
            id: 3,
            image: `guide3.jpeg`,
            category: 'Family Traditions',
            readTime: '1 Min Read',
            title: 'SayAfter at the Dinner Table: A New Holiday Tradition',
            description:
                'Learn how to turn holiday dinners and family reunions into interactive voice recording sessions that unite relatives across generations.',
        },
    ];

    const filteredArticles = articles.filter((article) => {
        const categoryMatch =
            selectedCategory === 'All' ||
            article.category === selectedCategory;

        const searchMatch =
            article.title.toLowerCase().includes(searchArticle.toLowerCase()) ||
            article.category.toLowerCase().includes(searchArticle.toLowerCase()) ||
            article.description.toLowerCase().includes(searchArticle.toLowerCase());

        return categoryMatch && searchMatch;
    });

    const [openFaq, setOpenFaq] = useState(0);

    const faqData = [
        {
            question: 'What is SayAfter?',
            answer:
                'SayAfter is a way to capture the meaning behind your memories, not just the photos. You can save moments, add your own words or voice to them, and build your life story over time or share them with the people who matter.',
        },
        {
            question: 'How does it actually work?',
            answer:
                'You add moments using photos, videos, voice notes or messages. Those moments can either become part of your life story, or be shared with someone now or at a specific time in the future.',
        },
        {
            question: 'What is a Storykeeper?',
            answer:
                'A Storykeeper is someone you trust to help build your story. They can add their own memories, moments or perspective, helping you capture more of your life than you could on your own. It turns your story into something shared, not just something you create alone.',
        },
        {
            question: 'Do people need the app to receive something?',
            answer:
                'No. They receive a link by email and can view it instantly. No app or account needed.',
        },
        {
            question: 'Is my content private?',
            answer:
                'Yes. Everything is private by default and only shared when you choose to share it.',
        },
    ];

    // Review 

    const [activeReview, setActiveReview] = useState(0);

    const reviews = [
        {
            text: 'Amazing app and experience! Really easy to use. Will definitely recommend to friends and family!!',
            name: 'Trustpilot reviewer',
        },
        {
            text: 'Such an amazing concept and idea. App really user friendly and slick to use. 10 out of 10',
            name: 'Liam',
        },
        {
            text: '“This app is genius and has been well thought out by the creators. Life is precious and being a Dad makes it all that more precious. I have utilised the app to share special messages with my son for milestones in his future. I found the app to be very user friendly also which is saying something as im not very tech savy.”',
            name: 'Gary',
        },
        {
            text: 'Easy to use and genuinely thoughtful. A great way to keep family stories alive.',
            name: 'Trustpilot reviewer',
        },
    ];

    useEffect(() => {
        const reviewTimer = setInterval(() => {
            setActiveReview((prev) => (prev + 1) % reviews.length);
        }, 6000);

        return () => clearInterval(reviewTimer);
    }, []);



    return (
        // MAIN CONTAINER

        <Container
            maxWidth="xl"
            disableGutters
            sx={{
                backgroundColor: '#EEE2D6',
            }}
        >

            {/*================= HERO SECTION 1 ================= */}
            <Stack
                spacing={4}
                sx={{
                    py: 10,
                    px: {
                        xs: 2,
                        sm: 4,
                        md: 6,
                    },
                    alignItems: 'center',
                    textAlign: 'center',
                }}
            >

                <Typography
                    sx={{
                        fontSize: '16px',
                        color: '#a8602dc7',
                    }}
                >
                    THE FAMILY STORYTELLING APP
                </Typography>


                <Typography
                    variant="h1"
                    sx={{
                        fontFamily: 'serif',
                        maxWidth: 900,
                        fontWeight: 500,
                        fontSize: {
                            xs: 25,
                            sm: 35,
                            md: 60,
                        },
                    }}
                >
                    Every photo holds a story.
                    <br />

                    <Box
                        component="span"
                        sx={{
                            color: '#a8602dc7',
                        }}
                    >
                        Only your family
                    </Box>{' '}
                    can tell it.
                </Typography>


                <Typography
                    sx={{
                        maxWidth: 700,
                    }}
                >
                    Turn your photos into meaningful stories your family can
                    relive together for generations.
                </Typography>


                {/* BUTTONS */}

                <Stack
                    direction={{
                        xs: 'column',
                        sm: 'row',
                    }}
                    spacing={2}
                    sx={{
                        alignItems: 'center',
                        pb: 7,
                    }}
                >

                    <Button
                        variant="contained"
                        sx={{
                            px: 4,
                            py: 1.5,
                            borderRadius: '46px',
                            textTransform: 'none',
                            fontSize: '15px',
                            fontWeight: 600,
                            color: '#f8f5f3',
                            backgroundColor: '#B57A58',
                            transition: 'transform 0.3s ease',

                            '&:hover': {
                                transform: 'translateY(-3px)',
                                backgroundColor: '#A86D4D',
                            },
                        }}
                    >
                        Start Recording Your Family Stories
                    </Button>


                    <Button
                        variant="contained"
                        sx={{
                            px: 4,
                            py: 1.5,
                            borderRadius: '35px',
                            border: '1px solid #00000094',
                            textTransform: 'none',
                            fontSize: '16px',
                            fontWeight: 500,
                            color: 'black',
                            backgroundColor: '#f0f0f0',
                            boxShadow: 'none',
                            transition: 'transform 0.3s ease',

                            '&:hover': {
                                transform: 'translateY(-3px)',
                                backgroundColor: '#ffffff',
                            },
                        }}
                    >
                        Explore How It Works
                    </Button>

                </Stack>


                {/* IMAGE CARDS */}

                <Stack
                    direction={{
                        xs: 'column',
                        md: 'row',
                    }}
                    spacing={3}
                    sx={{
                        width: '100%',
                    }}
                >

                    {images.map((item, index) => {

                        const isPlaying = playingIndex === index;

                        return (

                            <Card
                                key={item.image}
                                sx={{
                                    flex: 1,
                                    borderRadius: '24px',
                                    overflow: 'visible',
                                    boxShadow: 'none',
                                    backgroundColor: 'transparent',
                                }}
                            >

                                <Box
                                    sx={{
                                        position: 'relative',
                                        width: '100%',
                                        overflow: 'visible',
                                    }}
                                >

                                    <Box
                                        sx={{
                                            position: 'relative',
                                            width: '100%',
                                            overflow: 'visible',
                                            transition:
                                                'transform 0.5s ease',

                                            '&:hover': {
                                                transform:
                                                    'scale(1.03) translateY(-10px)',
                                            },

                                            '&:hover .speakerButton': {
                                                opacity: 1,
                                            },

                                            '&:hover .imageOverlay': {
                                                opacity: 1,
                                            },
                                        }}
                                    >

                                        {/* IMAGE */}

                                        <CardMedia
                                            component="img"
                                            image={item.image}
                                            alt={item.title}
                                            sx={{
                                                width: '100%',
                                                height: {
                                                    xs: '300px',
                                                    md: '350px',
                                                },
                                                objectFit: 'cover',
                                                borderRadius: '24px',
                                            }}
                                        />


                                        {/* OVERLAY */}

                                        <Box
                                            className="imageOverlay"
                                            sx={{
                                                position: 'absolute',
                                                inset: 0,
                                                backgroundColor:
                                                    'rgba(0,0,0,0.18)',
                                                borderRadius: '24px',
                                                opacity: 0,
                                                pointerEvents: 'none',
                                                transition:
                                                    'opacity 0.3s ease',
                                                zIndex: 1,
                                            }}
                                        />


                                        {/* VOICE LABEL */}

                                        {isPlaying && (

                                            <Box
                                                sx={{
                                                    position: 'absolute',
                                                    top: 0,
                                                    left: '50%',
                                                    transform:
                                                        'translateX(-50%)',
                                                    backgroundColor: '#fff',
                                                    borderRadius: '30px',
                                                    px: 3,
                                                    py: 1,
                                                    mt: 2,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: 1.5,
                                                    zIndex: 4,
                                                }}
                                            >

                                                <Box
                                                    sx={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '3px',
                                                        height: '28px',
                                                    }}
                                                >

                                                    <Box
                                                        sx={{
                                                            width: 3,
                                                            height: 14,
                                                            backgroundColor:
                                                                '#B97951',
                                                            transformOrigin:
                                                                'center',
                                                            animation:
                                                                'wave1 0.8s ease-in-out infinite',

                                                            '@keyframes wave1': {
                                                                '0%, 100%': {
                                                                    transform:
                                                                        'scaleY(0.7)',
                                                                },
                                                                '50%': {
                                                                    transform:
                                                                        'scaleY(1.4)',
                                                                },
                                                            },
                                                        }}
                                                    />

                                                    <Box
                                                        sx={{
                                                            width: 3,
                                                            height: 22,
                                                            backgroundColor:
                                                                '#B97951',
                                                            transformOrigin:
                                                                'center',
                                                            animation:
                                                                'wave2 0.7s ease-in-out infinite',

                                                            '@keyframes wave2': {
                                                                '0%, 100%': {
                                                                    transform:
                                                                        'scaleY(0.5)',
                                                                },
                                                                '50%': {
                                                                    transform:
                                                                        'scaleY(1)',
                                                                },
                                                            },
                                                        }}
                                                    />

                                                    <Box
                                                        sx={{
                                                            width: 3,
                                                            height: 28,
                                                            backgroundColor:
                                                                '#B97951',
                                                            transformOrigin:
                                                                'center',
                                                            animation:
                                                                'wave3 0.6s ease-in-out infinite',

                                                            '@keyframes wave3': {
                                                                '0%, 100%': {
                                                                    transform:
                                                                        'scaleY(0.5)',
                                                                },
                                                                '50%': {
                                                                    transform:
                                                                        'scaleY(1)',
                                                                },
                                                            },
                                                        }}
                                                    />

                                                    <Box
                                                        sx={{
                                                            width: 3,
                                                            height: 18,
                                                            backgroundColor:
                                                                '#B97951',
                                                            transformOrigin:
                                                                'center',
                                                            animation:
                                                                'wave4 0.75s ease-in-out infinite',

                                                            '@keyframes wave4': {
                                                                '0%, 100%': {
                                                                    transform:
                                                                        'scaleY(1)',
                                                                },
                                                                '50%': {
                                                                    transform:
                                                                        'scaleY(0.5)',
                                                                },
                                                            },
                                                        }}
                                                    />

                                                    <Box
                                                        sx={{
                                                            width: 3,
                                                            height: 11,
                                                            backgroundColor:
                                                                '#B97951',
                                                            transformOrigin:
                                                                'center',
                                                            animation:
                                                                'wave5 0.9s ease-in-out infinite',

                                                            '@keyframes wave5': {
                                                                '0%, 100%': {
                                                                    transform:
                                                                        'scaleY(0.7)',
                                                                },
                                                                '50%': {
                                                                    transform:
                                                                        'scaleY(1.5)',
                                                                },
                                                            },
                                                        }}
                                                    />

                                                </Box>


                                                <Typography
                                                    sx={{
                                                        fontWeight: 600,
                                                        fontSize: '15px',
                                                        whiteSpace:
                                                            'nowrap',
                                                        color: '#2A2521',
                                                    }}
                                                >
                                                    Gran's voice
                                                </Typography>

                                            </Box>
                                        )}


                                        {/* SPEAKER BUTTON */}

                                        <IconButton
                                            className="speakerButton"
                                            onClick={() =>
                                                toggleAudio(
                                                    index,
                                                    item.audio
                                                )
                                            }
                                            sx={{
                                                position: 'absolute',
                                                top: '50%',
                                                left: '50%',
                                                transform:
                                                    'translate(-50%, -50%)',
                                                width: '65px',
                                                height: '65px',
                                                backgroundColor:
                                                    'rgba(255,255,255,0.9)',
                                                color: '#B97951',
                                                opacity: 0,
                                                zIndex: 3,
                                                transition:
                                                    'opacity 0.3s ease, transform 0.3s ease',

                                                '&:hover': {
                                                    backgroundColor: '#fff',
                                                    transform:
                                                        'translate(-50%, -50%) scale(1.08)',
                                                },
                                            }}
                                        >

                                            {isPlaying ? (
                                                <VolumeUp
                                                    sx={{
                                                        fontSize: 38,
                                                    }}
                                                />
                                            ) : (
                                                <VolumeOff
                                                    sx={{
                                                        fontSize: 38,
                                                    }}
                                                />
                                            )}

                                        </IconButton>


                                        {/* PLAYING TITLE */}

                                        {isPlaying && (

                                            <Typography
                                                sx={{
                                                    position: 'absolute',
                                                    top: 'calc(50% + 120px)',
                                                    left: '50%',
                                                    transform:
                                                        'translateX(-50%)',
                                                    width: '100%',
                                                    textAlign: 'center',
                                                    fontFamily:
                                                        'Lora, serif',
                                                    fontSize: '20px',
                                                    fontStyle: 'italic',
                                                    fontWeight: 500,
                                                    color: '#FFFFFF',
                                                    whiteSpace:
                                                        'nowrap',
                                                    zIndex: 4,
                                                    animation:
                                                        'titleUp 0.5s ease-out forwards',

                                                    '@keyframes titleUp': {
                                                        '0%': {
                                                            opacity: 0,
                                                            transform:
                                                                'translate(-50%, 15px)',
                                                        },

                                                        '100%': {
                                                            opacity: 1,
                                                            transform:
                                                                'translate(-50%, 0)',
                                                        },
                                                    },
                                                }}
                                            >
                                                {item.title}
                                            </Typography>

                                        )}

                                    </Box>


                                    {/* NORMAL TITLE */}

                                    {!isPlaying && (

                                        <Typography
                                            sx={{
                                                mt: 2,
                                                textAlign: 'left',
                                                pl: 2,
                                                fontFamily:
                                                    'Lora, serif',
                                                fontSize: '18px',
                                                fontStyle: 'italic',
                                                color: '#5f5046',
                                            }}
                                        >
                                            {item.title}
                                        </Typography>

                                    )}

                                </Box>

                            </Card>
                        );
                    })}

                </Stack>


                {/* SHARED AUDIO */}

                <audio
                    ref={audioRef}
                    onEnded={() => setPlayingIndex(null)}
                />

            </Stack>

            {/* ================= STORIES SECTION 2 ================= */}

            <Container
                maxWidth="xl"
                component="section"
                sx={{
                    position: 'relative',
                    minHeight: {
                        xs: '1100px',
                        sm: '900px',
                        md: '1072px',
                    },
                    width: 'vw',
                    overflow: 'hidden',
                    backgroundColor: '#f4efea',
                }}
            >

                {/* CAPTURE IMAGE 1 */}

                <Box
                    sx={{
                        position: 'absolute',
                        width: '184px',
                        height: '199px',
                        left: {
                            xs: 'auto',
                            md: 'calc(50% - 581px)',
                        },
                        top: '257px',
                        zIndex: 1,
                        display: {
                            xs: 'none',
                            md: 'block',
                        },

                        animation:
                            'float1 5s ease-in-out infinite',

                        '@keyframes float1': {
                            '0%, 100%': {
                                transform:
                                    'translateY(0) rotate(0deg)',
                            },

                            '50%': {
                                transform:
                                    'translateY(-12px) rotate(1deg)',
                            },
                        },
                    }}
                >

                    <Box
                        component="img"
                        src="./capture1.png"
                        alt="photo"
                        sx={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            borderRadius: '16px',
                            cursor: 'pointer',
                            transition:
                                'transform 0.4s ease',

                            '&:hover': {
                                transform: 'scale(1.06)',
                            },
                        }}
                    />

                </Box>


                {/* CAPTURE IMAGE 2 */}

                <Box
                    sx={{
                        position: 'absolute',
                        width: '255px',
                        height: '148px',
                        left: {
                            xs: 'auto',
                            md: 'calc(50% + 338px)',
                        },
                        top: '197px',
                        zIndex: 1,
                        display: {
                            xs: 'none',
                            md: 'block',
                        },

                        animation:
                            'float2 6s ease-in-out infinite',

                        '@keyframes float2': {
                            '0%, 100%': {
                                transform:
                                    'translateY(0) rotate(0deg)',
                            },

                            '50%': {
                                transform:
                                    'translateY(10px) rotate(-1.5deg)',
                            },
                        },
                    }}
                >

                    <Box
                        component="img"
                        src="./capture2.png"
                        alt="photo"
                        sx={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            borderRadius: '16px',
                            cursor: 'pointer',
                            transition:
                                'transform 0.5s ease',

                            '&:hover': {
                                transform:
                                    'scale(1.07) rotate(1deg)',
                            },
                        }}
                    />

                </Box>


                {/* CAPTURE IMAGE 3 */}

                <Box
                    sx={{
                        position: 'absolute',
                        width: '218px',
                        height: '117px',
                        left: {
                            xs: 'auto',
                            md: 'calc(50% - 556px)',
                        },
                        top: '691px',
                        zIndex: 1,
                        display: {
                            xs: 'none',
                            md: 'block',
                        },

                        animation:
                            'float3 5.5s ease-in-out infinite',

                        '@keyframes float3': {
                            '0%, 100%': {
                                transform:
                                    'translateY(0) rotate(0deg)',
                            },

                            '50%': {
                                transform:
                                    'translateY(-9px) rotate(-1deg)',
                            },
                        },
                    }}
                >

                    <Box
                        component="img"
                        src="./capture3.png"
                        alt="photo"
                        sx={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            borderRadius: '16px',
                            cursor: 'pointer',
                            transition:
                                'transform 0.45s ease',

                            '&:hover': {
                                transform:
                                    'scale(1.08) rotate(-1deg)',
                            },
                        }}
                    />

                </Box>


                {/* CAPTURE IMAGE 4 */}

                <Box
                    sx={{
                        position: 'absolute',
                        width: '160px',
                        height: '210px',
                        left: {
                            xs: 'auto',
                            md: 'calc(50% + 338px)',
                        },
                        top: '623px',
                        zIndex: 1,
                        display: {
                            xs: 'none',
                            md: 'block',
                        },

                        animation:
                            'float4 6.5s ease-in-out infinite',

                        '@keyframes float4': {
                            '0%, 100%': {
                                transform:
                                    'translateY(0) rotate(0deg)',
                            },

                            '50%': {
                                transform:
                                    'translateY(12px) rotate(1.5deg)',
                            },
                        },
                    }}
                >

                    <Box
                        component="img"
                        src="./capture4.png"
                        alt="photo"
                        sx={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            borderRadius: '16px',
                            cursor: 'pointer',
                            transition:
                                'transform 0.5s ease',

                            '&:hover': {
                                transform:
                                    'scale(1.06) rotate(-1deg)',
                            },
                        }}
                    />

                </Box>


                {/* CIRCLE */}

                <Box
                    sx={{
                        position: 'absolute',
                        width: {
                            xs: '90vw',
                            sm: '90vw',
                            md: '850px',
                        },
                        height: {
                            xs: '150vh',
                            sm: '750px',
                            md: '850px',
                        },
                        borderRadius: {
                            xs: '32px',
                            sm: '32px',
                            md: '50%',
                        },
                        top: {
                            xs: '80px',
                            md: '140px',
                        },
                        left: '50%',
                        transform:
                            'translateX(-50%)',
                        backgroundColor: '#f1e6dc',
                    }}
                />


                {/* OUTER RING */}

                <Box
                    sx={{
                        position: 'absolute',
                        width: {
                            xs: '90vw',
                            sm: '90vw',
                            md: '880px',
                        },
                        height: {
                            xs: '150vh',
                            sm: '750px',
                            md: '880px',
                        },
                        borderRadius: {
                            xs: '32px',
                            sm: '32px',
                            md: '50%',
                        },
                        top: {
                            xs: '80px',
                            md: '125px',
                        },
                        left: '50%',
                        transform:
                            'translateX(-50%)',
                        border:
                            '1px solid rgba(181, 122, 88, 0.18)',
                        pointerEvents: 'none',
                        zIndex: 0,
                    }}
                >

                    {/* ROTATING DOTS */}

                    <Box
                        sx={{
                            position: 'absolute',
                            inset: 0,

                            animation:
                                'rotateDots 35s linear infinite',

                            '@keyframes rotateDots': {
                                from: {
                                    transform:
                                        'rotate(0deg)',
                                },

                                to: {
                                    transform:
                                        'rotate(360deg)',
                                },
                            },
                        }}
                    >

                        {/* DOT 1 */}

                        <Box
                            sx={{
                                position: 'absolute',
                                width: '11px',
                                height: '11px',
                                borderRadius: '50%',
                                backgroundColor: '#B57A58',
                                opacity: 0.7,
                                top: '-5px',
                                left: '50%',
                                transform:
                                    'translateX(-50%)',
                            }}
                        />


                        {/* DOT 2 */}

                        <Box
                            sx={{
                                position: 'absolute',
                                width: '9px',
                                height: '9px',
                                borderRadius: '50%',
                                backgroundColor: '#B57A58',
                                opacity: 0.6,
                                top: '50%',
                                right: '-4px',
                                transform:
                                    'translateY(-50%)',
                            }}
                        />


                        {/* DOT 3 */}

                        <Box
                            sx={{
                                position: 'absolute',
                                width: '10px',
                                height: '10px',
                                borderRadius: '50%',
                                backgroundColor: '#B57A58',
                                opacity: 0.65,
                                bottom: '-5px',
                                left: '50%',
                                transform:
                                    'translateX(-50%)',
                            }}
                        />


                        {/* DOT 4 */}

                        <Box
                            sx={{
                                position: 'absolute',
                                width: '8px',
                                height: '8px',
                                borderRadius: '50%',
                                backgroundColor: '#B57A58',
                                opacity: 0.55,
                                top: '50%',
                                left: '-4px',
                                transform:
                                    'translateY(-50%)',
                            }}
                        />

                    </Box>

                </Box>


                {/* MEMORY CONTENT */}

                <Box
                    sx={{
                        position: 'relative',
                        zIndex: 1,
                        height: 'auto',
                        width: {
                            xs: '100%',
                            md: '557px',
                        },
                        margin: '0 auto',
                        pt: {
                            xs: '140px',
                            md: '246px',
                        },
                        px: {
                            xs: 3,
                            sm: 4,
                            md: 0,
                        },
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}
                >

                    {/* TITLE */}

                    <Box
                        sx={{
                            width: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '24px',
                        }}
                    >

                        <Typography
                            sx={{
                                fontFamily:
                                    'Inter, sans-serif',
                                fontSize: '14px',
                                fontWeight: 500,
                                lineHeight: '20px',
                                letterSpacing: '0.08em',
                                textTransform: 'uppercase',
                                textAlign: 'center',
                                color: '#B57A58',
                            }}
                        >
                            EVERY MEMORY HAS A STORY
                        </Typography>


                        <Typography
                            sx={{
                                width: {
                                    xs: '100%',
                                    md: '532px',
                                },
                                fontFamily: 'Lora',
                                fontSize: {
                                    xs: '32px',
                                    sm: '38px',
                                    md: '44px',
                                },
                                fontWeight: 500,
                                lineHeight: {
                                    xs: '40px',
                                    md: '50px',
                                },
                                textAlign: 'center',
                                color: '#2A2521',
                            }}
                        >
                            Photos capture moments.
                            Stories make them last.
                        </Typography>


                        <Typography
                            sx={{
                                width: {
                                    xs: '100%',
                                    md: '619px',
                                },
                                fontFamily:
                                    'Inter, sans-serif',
                                fontSize: {
                                    xs: '16px',
                                    md: '18px',
                                },
                                fontWeight: 400,
                                lineHeight: '30px',
                                textAlign: 'center',
                                color: '#514B45',
                            }}
                        >
                            Every photo captures a moment. Only you can tell
                            the story behind it. Record the voices, memories
                            and emotions that turn your favourite photos into
                            stories your family can relive.
                        </Typography>

                    </Box>


                    {/* STORY LIST */}

                    <Box
                        sx={{
                            width: {
                                xs: '100%',
                                sm: '507px',
                            },
                            mt: {
                                xs: 4,
                                md: 1,
                            },
                            display: 'flex',
                            flexDirection: 'column',
                        }}
                    >

                        {stories.map((story, index) => (

                            <Box
                                key={story.number}
                                sx={{
                                    width: '90%',
                                    minHeight: {
                                        xs: '105px',
                                        md: '119px',
                                    },
                                    display: 'flex',
                                    alignItems:
                                        'flex-start',
                                    gap: '20px',
                                    py: '32px',

                                    borderBottom:
                                        index !== stories.length - 1
                                            ? '1px solid #E1DAD2'
                                            : 'none',
                                }}
                            >

                                <Typography
                                    sx={{
                                        width: '48px',
                                        flexShrink: 0,
                                        fontFamily:
                                            'Lora, serif',
                                        fontSize: '30px',
                                        fontWeight: 400,
                                        lineHeight: '30px',
                                        color:
                                            'rgba(181, 122, 88, 0.67)',
                                    }}
                                >
                                    {story.number}
                                </Typography>


                                <Box
                                    sx={{
                                        flex: 1,
                                    }}
                                >

                                    <Typography
                                        sx={{
                                            fontFamily:
                                                'Lora, serif',
                                            fontSize: '22px',
                                            textAlign: 'left',
                                            fontWeight: 500,
                                            lineHeight: '28px',
                                            color: '#2A2521',
                                        }}
                                    >
                                        {story.title}
                                    </Typography>


                                    <Typography
                                        sx={{
                                            pt: '6px',
                                            textAlign: 'left',
                                            fontFamily:
                                                'DM Sans, sans-serif',
                                            fontSize: '14px',
                                            fontWeight: 300,
                                            lineHeight: '20px',
                                            color: '#514B45',
                                        }}
                                    >
                                        {story.description}
                                    </Typography>

                                </Box>

                            </Box>

                        ))}

                    </Box>

                </Box>

            </Container>


            {/*================= STORY INSPIRATION SECTION 3 ================= */}

            <Box
                component="section"
                sx={{
                    width: '100%',
                    backgroundColor: '#F7F5F2',
                    py: {
                        xs: 8,
                        sm: 10,
                        md: 12,
                    },
                }}
            >

                <Container
                    maxWidth={false}
                    sx={{
                        maxWidth: '1000px',
                        mx: 'auto',
                        px: {
                            xs: 2,
                            sm: 4,
                            md: 0,
                        },
                    }}
                >

                    {/* HEADING */}

                    <Box
                        sx={{
                            textAlign: 'center',
                            maxWidth: '1100px',
                            mx: 'auto',
                        }}
                    >

                        <Typography
                            sx={{
                                fontFamily:
                                    'Inter, sans-serif',
                                fontSize: '14px',
                                lineHeight: '20px',
                                fontWeight: 550,
                                letterSpacing: '0.08em',
                                textTransform:
                                    'uppercase',
                                color: '#B57A58',
                                mb: 2,
                            }}
                        >
                            STORY INSPIRATION
                        </Typography>


                        <Typography
                            sx={{
                                fontFamily:
                                    'Lora, serif',
                                fontSize: {
                                    xs: '36px',
                                    sm: '48px',
                                    md: '50px',
                                },
                                lineHeight: {
                                    xs: '44px',
                                    sm: '55px',
                                    md: '64px',
                                },
                                fontWeight: 500,
                                color: '#2A2521',
                            }}
                        >
                            Not sure where to start?{' '}

                            <Box
                                component="span"
                                sx={{
                                    color: '#B57A58',
                                    fontStyle: 'italic',
                                }}
                            >
                                Spin a prompt.
                            </Box>

                        </Typography>


                        <Typography
                            sx={{
                                maxWidth: '780px',
                                mx: 'auto',
                                mt: 2.5,
                                fontFamily:
                                    'Inter, sans-serif',
                                fontSize: {
                                    xs: '16px',
                                    md: '17px',
                                },
                                lineHeight: {
                                    xs: '26px',
                                    md: '32px',
                                },
                                color: '#6B665F',
                            }}
                        >
                            Explore real conversation starters to unlock
                            precious family memories. Pick a question, tap
                            record, and save their voice forever.
                        </Typography>

                    </Box>



                    {/* CATEGORY BUTTONS */}

                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent:
                                'center',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: 1.5,
                            mt: 6,
                            maxWidth: '1050px',
                            mx: 'auto',
                        }}
                    >

                        {categories.map((category) => (

                            <Button
                                key={category}
                                onClick={() => {

                                    setActiveCategory(
                                        category
                                    );

                                    if (
                                        category ===
                                        'All'
                                    ) {

                                        setActivePrompt(1);

                                    } else {

                                        const promptIndex =
                                            prompts.findIndex(
                                                (prompt) =>
                                                    prompt.category ===
                                                    category.toUpperCase()
                                            );

                                        if (
                                            promptIndex !==
                                            -1
                                        ) {
                                            setActivePrompt(
                                                promptIndex
                                            );
                                        }
                                    }
                                }}
                                sx={{
                                    minHeight: '48px',
                                    px: {
                                        xs: 2.5,
                                        md: 3.5,
                                    },
                                    borderRadius: '30px',
                                    border:
                                        '1px solid #DCCFC2',
                                    backgroundColor:
                                        activeCategory ===
                                            category
                                            ? '#B57A58'
                                            : '#FFFFFF',
                                    color:
                                        activeCategory ===
                                            category
                                            ? '#FFFFFF'
                                            : '#514B45',
                                    fontFamily:
                                        'Inter, sans-serif',
                                    fontSize: {
                                        xs: '14px',
                                        md: '15px',
                                    },
                                    fontWeight: 400,
                                    textTransform:
                                        'none',
                                    boxShadow:
                                        activeCategory ===
                                            category
                                            ? '0 8px 20px rgba(181,122,88,0.20)'
                                            : 'none',
                                    transition:
                                        'all 0.3s ease',

                                    '&:hover': {
                                        backgroundColor:
                                            '#B57A58',
                                        color: '#FFFFFF',
                                        borderColor:
                                            '#B57A58',
                                    },
                                }}
                            >
                                {category}
                            </Button>

                        ))}

                    </Box>



                    {/* PROMPT CARD */}

                    <Box
                        sx={{
                            position: 'relative',
                            maxWidth: '900px',
                            minHeight: {
                                xs: '500px',
                                md: '450px',
                            },
                            mx: 'auto',
                            mt: 6,
                            perspective:
                                '1200px',
                        }}
                    >

                        {/* FLIP WRAPPER */}

                        <Box
                            sx={{
                                position:
                                    'relative',
                                width: '100%',
                                minHeight: {
                                    xs: '500px',
                                    md: '450px',
                                },
                                transformStyle:
                                    'preserve-3d',
                                animation: isFlipping
                                    ? 'flipCard 2s cubic-bezier(0.2, 0.8, 0.3, 1)'
                                    : 'none',

                                '@keyframes flipCard': {
                                    '0%': {
                                        transform:
                                            'rotateY(0deg)',
                                    },

                                    '100%': {
                                        transform:
                                            'rotateY(180deg)',
                                    },
                                },
                            }}
                        >

                            {/* FRONT CARD */}

                            <Card
                                sx={{
                                    position:
                                        'absolute',
                                    inset: 0,
                                    minHeight: {
                                        xs: '500px',
                                        md: '450px',
                                    },
                                    px: {
                                        xs: 3,
                                        sm: 5,
                                        md: 8,
                                    },
                                    py: {
                                        xs: 6,
                                        md: 7,
                                    },
                                    display: 'flex',
                                    flexDirection:
                                        'column',
                                    alignItems:
                                        'center',
                                    justifyContent:
                                        'center',
                                    textAlign:
                                        'center',
                                    backgroundColor:
                                        '#FFFFFF',
                                    border:
                                        '3px solid #E9E1D9',
                                    borderRadius:
                                        '32px',
                                    boxShadow:
                                        'none',
                                    backfaceVisibility:
                                        'hidden',
                                    WebkitBackfaceVisibility:
                                        'hidden',
                                    overflow:
                                        'hidden',

                                    '&::before': {
                                        content:
                                            '""',
                                        position:
                                            'absolute',
                                        top: '-3px',
                                        left: '25%',
                                        width: '50%',
                                        height: '3px',
                                        backgroundColor:
                                            '#B57A58',
                                    },
                                }}
                            >

                                <Typography
                                    sx={{
                                        fontFamily:
                                            'Inter, sans-serif',
                                        fontSize:
                                            '13px',
                                        fontWeight: 600,
                                        letterSpacing:
                                            '0.12em',
                                        color:
                                            '#B57A58',
                                        textTransform:
                                            'uppercase',
                                        mb: 3,
                                    }}
                                >
                                    {
                                        prompts[
                                            activePrompt
                                        ].category
                                    }
                                </Typography>


                                <Typography
                                    sx={{
                                        maxWidth:
                                            '700px',
                                        fontFamily:
                                            'Lora, serif',
                                        fontSize: {
                                            xs: '25px',
                                            sm: '31px',
                                            md: '36px',
                                        },
                                        lineHeight: {
                                            xs: '36px',
                                            sm: '44px',
                                            md: '50px',
                                        },
                                        fontWeight: 500,
                                        color:
                                            '#2A2521',
                                    }}
                                >
                                    “
                                    {
                                        prompts[
                                            activePrompt
                                        ].question
                                    }
                                    ”
                                </Typography>


                                <Typography
                                    sx={{
                                        maxWidth:
                                            '650px',
                                        mt: 3,
                                        fontFamily:
                                            'Inter, sans-serif',
                                        fontSize:
                                            '15px',
                                        lineHeight:
                                            '25px',
                                        color:
                                            '#77716A',
                                    }}
                                >
                                    <Box
                                        component="span"
                                        sx={{
                                            fontWeight: 600,
                                            color:
                                                '#514B45',
                                        }}
                                    >
                                        Tip:
                                    </Box>{' '}
                                    {
                                        prompts[
                                            activePrompt
                                        ].tip
                                    }
                                </Typography>


                                <Stack
                                    direction={{
                                        xs: 'column',
                                        sm: 'row',
                                    }}
                                    spacing={2}
                                    sx={{
                                        mt: 5,
                                        alignItems:
                                            'center',
                                    }}
                                >

                                    <Button
                                        variant="contained"
                                        sx={{
                                            px: 3,
                                            py: 1.5,
                                            borderRadius:
                                                '40px',
                                            backgroundColor:
                                                '#B57A58',
                                            color:
                                                '#FFFFFF',
                                            fontFamily:
                                                'Inter, sans-serif',
                                            fontSize:
                                                '14px',
                                            fontWeight:
                                                600,
                                            textTransform:
                                                'none',
                                            boxShadow:
                                                'none',

                                            '&:hover': {
                                                backgroundColor:
                                                    '#A86D4D',
                                                transform:
                                                    'translateY(-2px)',
                                            },
                                        }}
                                    >
                                        Start Recording Your Family Stories
                                    </Button>


                                    <Button
                                        variant="outlined"
                                        onClick={
                                            shufflePrompt
                                        }
                                        disabled={
                                            isFlipping
                                        }
                                        sx={{
                                            px: 4,
                                            py: 1.5,
                                            borderRadius:
                                                '40px',
                                            border:
                                                '1px solid #CFC3B8',
                                            color:
                                                '#514B45',
                                            fontFamily:
                                                'Inter, sans-serif',
                                            fontSize:
                                                '14px',
                                            fontWeight:
                                                600,
                                            textTransform:
                                                'none',
                                            backgroundColor:
                                                '#FFFFFF',
                                            transition:
                                                'all 0.3s ease',

                                            '&:hover': {
                                                borderColor:
                                                    '#B57A58',
                                                color:
                                                    '#B57A58',
                                                backgroundColor:
                                                    '#FBF8F5',
                                                transform:
                                                    'translateY(-2px)',
                                            },
                                        }}
                                    >
                                        Shuffle Prompt
                                    </Button>

                                </Stack>

                            </Card>



                            {/* BACK CARD */}

                            <Card
                                sx={{
                                    position:
                                        'absolute',
                                    inset: 0,
                                    minHeight: {
                                        xs: '500px',
                                        md: '450px',
                                    },
                                    px: {
                                        xs: 3,
                                        sm: 5,
                                        md: 8,
                                    },
                                    py: {
                                        xs: 6,
                                        md: 7,
                                    },
                                    display: 'flex',
                                    flexDirection:
                                        'column',
                                    alignItems:
                                        'center',
                                    justifyContent:
                                        'center',
                                    textAlign:
                                        'center',
                                    backgroundColor:
                                        '#FFFFFF',
                                    border:
                                        '3px solid #E9E1D9',
                                    borderRadius:
                                        '32px',
                                    boxShadow:
                                        'none',
                                    backfaceVisibility:
                                        'hidden',
                                    WebkitBackfaceVisibility:
                                        'hidden',
                                    transform:
                                        'rotateY(180deg)',
                                    overflow:
                                        'hidden',

                                    '&::before': {
                                        content:
                                            '""',
                                        position:
                                            'absolute',
                                        top: '-3px',
                                        left: '25%',
                                        width: '50%',
                                        height: '3px',
                                        backgroundColor:
                                            '#B57A58',
                                    },
                                }}
                            >

                                <Typography
                                    sx={{
                                        fontFamily:
                                            'Inter, sans-serif',
                                        fontSize:
                                            '13px',
                                        fontWeight: 600,
                                        letterSpacing:
                                            '0.12em',
                                        color:
                                            '#B57A58',
                                        textTransform:
                                            'uppercase',
                                        mb: 3,
                                    }}
                                >
                                    {
                                        prompts[
                                            nextPrompt
                                        ].category
                                    }
                                </Typography>


                                <Typography
                                    sx={{
                                        maxWidth:
                                            '700px',
                                        fontFamily:
                                            'Lora, serif',
                                        fontSize: {
                                            xs: '25px',
                                            sm: '31px',
                                            md: '36px',
                                        },
                                        lineHeight: {
                                            xs: '36px',
                                            sm: '44px',
                                            md: '50px',
                                        },
                                        fontWeight: 500,
                                        color:
                                            '#2A2521',
                                    }}
                                >
                                    “
                                    {
                                        prompts[
                                            nextPrompt
                                        ].question
                                    }
                                    ”
                                </Typography>


                                <Typography
                                    sx={{
                                        maxWidth:
                                            '650px',
                                        mt: 3,
                                        fontFamily:
                                            'Inter, sans-serif',
                                        fontSize:
                                            '15px',
                                        lineHeight:
                                            '25px',
                                        color:
                                            '#77716A',
                                    }}
                                >
                                    <Box
                                        component="span"
                                        sx={{
                                            fontWeight: 600,
                                            color:
                                                '#514B45',
                                        }}
                                    >
                                        Tip:
                                    </Box>{' '}
                                    {
                                        prompts[
                                            nextPrompt
                                        ].tip
                                    }
                                </Typography>


                                <Stack
                                    direction={{
                                        xs: 'column',
                                        sm: 'row',
                                    }}
                                    spacing={2}
                                    sx={{
                                        mt: 5,
                                        alignItems:
                                            'center',
                                    }}
                                >

                                    <Button
                                        variant="contained"
                                        sx={{
                                            px: 3,
                                            py: 1.5,
                                            borderRadius:
                                                '40px',
                                            backgroundColor:
                                                '#B57A58',
                                            color:
                                                '#FFFFFF',
                                            fontFamily:
                                                'Inter, sans-serif',
                                            fontSize:
                                                '14px',
                                            fontWeight:
                                                600,
                                            textTransform:
                                                'none',
                                            boxShadow:
                                                'none',
                                        }}
                                    >
                                        Start Recording Your Family Stories
                                    </Button>


                                    <Button
                                        variant="outlined"
                                        onClick={
                                            shufflePrompt
                                        }
                                        disabled={
                                            isFlipping
                                        }
                                        sx={{
                                            px: 4,
                                            py: 1.5,
                                            borderRadius:
                                                '40px',
                                            border:
                                                '1px solid #CFC3B8',
                                            color:
                                                '#514B45',
                                            fontFamily:
                                                'Inter, sans-serif',
                                            fontSize:
                                                '14px',
                                            fontWeight:
                                                600,
                                            textTransform:
                                                'none',
                                            backgroundColor:
                                                '#FFFFFF',
                                        }}
                                    >
                                        Shuffle Prompt
                                    </Button>

                                </Stack>

                            </Card>

                        </Box>

                    </Box>

                </Container>

            </Box>

            {/*================= APPROACH SECTION 4 =================== */}

            <Box
                component="section"
                sx={{
                    width: '100%',
                    backgroundColor: '#F7F3EF',
                    py: {
                        xs: 8,
                        md: 10,
                    },
                }}
            >

                <Container
                    maxWidth={false}
                    sx={{
                        maxWidth: '1450px',
                        mx: 'auto',
                        px: {
                            xs: 3,
                            sm: 4,
                            md: 0,
                        },
                    }}
                >

                    {/* TITLE */}

                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection:
                                'column',
                            alignItems:
                                'flex-start',
                            gap: 1,
                        }}
                    >

                        <Typography
                            sx={{
                                fontFamily:
                                    'Inter, sans-serif',
                                fontSize: '15px',
                                lineHeight: '20px',
                                fontWeight: 500,
                                letterSpacing:
                                    '0.06em',
                                color:
                                    '#B57A58',
                            }}
                        >
                            THE SAY AFTER APPROACH
                        </Typography>


                        <Typography
                            sx={{
                                textAlign: 'left',
                                maxWidth: '595px',
                                fontFamily:
                                    'Lora, serif',
                                fontSize: {
                                    xs: '32px',
                                    sm: '38px',
                                    md: '44px',
                                },
                                lineHeight: {
                                    xs: '40px',
                                    sm: '46px',
                                    md: '50px',
                                },
                                fontWeight: 500,
                                color:
                                    '#241C14',
                            }}
                        >
                            Turn memories into stories your family can relive.
                            Family Storytelling
                        </Typography>

                    </Box>


                    {/* DIVIDER */}

                    <Box
                        sx={{
                            position:
                                'relative',
                            width: '100%',
                            height: '5px',
                            mt: 5,
                            mb: 6,
                            backgroundColor:
                                'rgba(217, 211, 200, 0.4)',
                        }}
                    >

                        <Box
                            sx={{
                                position:
                                    'absolute',
                                left: 0,
                                top: 0,
                                height: '5px',
                                backgroundColor:
                                    '#B57A58',

                                width: {
                                    xs: `${(activeApproach + 1) * 25}%`,
                                    sm: `${(activeApproach + 1) * 25}%`,
                                    md: `${(activeApproach + 1) * 25}%`,
                                },

                                transition:
                                    'width 0.5s ease',
                            }}
                        />

                    </Box>


                    {/* OPTIONS */}

                    <Grid
                        container
                        spacing={{
                            xs: 5,
                            sm: 5,
                            md: 6,
                        }}
                    >

                        {/* PHOTOS */}

                        <Grid
                            size={{
                                xs: 12,
                                sm: 6,
                                md: 3,
                            }}
                            onClick={() =>
                                setActiveApproach(0)
                            }
                            sx={{
                                cursor:
                                    'pointer',
                                py: 4,
                                px: 3,
                                borderRadius:
                                    '20px',

                                border:
                                    activeApproach ===
                                        0
                                        ? '2px solid #b57a586b'
                                        : '2px solid transparent',

                                backgroundColor:
                                    activeApproach ===
                                        0
                                        ? '#f3e9dfc9'
                                        : 'transparent',

                                transition:
                                    'background-color 0.3s ease',
                            }}
                        >

                            <Box
                                sx={{
                                    textAlign:
                                        'left',
                                    display:
                                        'flex',
                                    flexDirection:
                                        'column',
                                    gap: 3,
                                }}
                            >

                                <Box
                                    sx={{
                                        width:
                                            '64px',
                                        height:
                                            '64px',
                                        display:
                                            'flex',
                                        alignItems:
                                            'center',
                                        justifyContent:
                                            'center',
                                        backgroundColor:
                                            activeApproach ===
                                                0
                                                ? '#B57A58'
                                                : '#EEE2D6',
                                        borderRadius:
                                            '16px',
                                    }}
                                >

                                    <Box
                                        component="img"
                                        src="./Camera.png"
                                        alt="Photos"
                                        sx={{
                                            width:
                                                '32px',
                                            height:
                                                '32px',
                                            objectFit:
                                                'contain',
                                        }}
                                    />

                                </Box>


                                <Box>

                                    <Typography
                                        sx={{
                                            fontFamily:
                                                'Lora, serif',
                                            fontSize:
                                                '24px',
                                            lineHeight:
                                                '28px',
                                            fontWeight:
                                                500,
                                            color:
                                                '#2A2521',
                                        }}
                                    >
                                        Photos & Videos
                                    </Typography>


                                    <Typography
                                        sx={{
                                            mt: 1.5,
                                            fontFamily:
                                                'Inter, sans-serif',
                                            fontSize:
                                                '18px',
                                            lineHeight:
                                                '24px',
                                            color:
                                                '#514B45',
                                        }}
                                    >
                                        Bring your photos and videos.
                                    </Typography>

                                </Box>

                            </Box>

                        </Grid>



                        {/* VOICE */}

                        <Grid
                            size={{
                                xs: 12,
                                sm: 6,
                                md: 3,
                            }}
                            onClick={() =>
                                setActiveApproach(1)
                            }
                            sx={{
                                cursor:
                                    'pointer',
                                py: 4,
                                px: 3,
                                borderRadius:
                                    '20px',

                                border:
                                    activeApproach ===
                                        1
                                        ? '2px solid #b57a586b'
                                        : '2px solid transparent',

                                backgroundColor:
                                    activeApproach ===
                                        1
                                        ? '#f3e9dfc9'
                                        : 'transparent',
                            }}
                        >

                            <Box
                                sx={{
                                    display:
                                        'flex',
                                    flexDirection:
                                        'column',
                                    gap: 3,
                                }}
                            >

                                <Box
                                    sx={{
                                        width:
                                            '64px',
                                        height:
                                            '64px',
                                        display:
                                            'flex',
                                        alignItems:
                                            'center',
                                        justifyContent:
                                            'center',
                                        backgroundColor:
                                            activeApproach ===
                                                1
                                                ? '#B57A58'
                                                : '#EEE2D6',
                                        borderRadius:
                                            '16px',
                                    }}
                                >

                                    <Box
                                        component="img"
                                        src="./mike.png"
                                        alt="Voice"
                                        sx={{
                                            width:
                                                '32px',
                                            height:
                                                '32px',
                                        }}
                                    />

                                </Box>


                                <Box>

                                    <Typography
                                        sx={{
                                            fontFamily:
                                                'Lora, serif',
                                            fontSize:
                                                '24px',
                                            lineHeight:
                                                '28px',
                                            fontWeight:
                                                500,
                                            color:
                                                '#2A2521',
                                        }}
                                    >
                                        Voice Recordings
                                    </Typography>


                                    <Typography
                                        sx={{
                                            mt: 1.5,
                                            fontFamily:
                                                'Inter, sans-serif',
                                            fontSize:
                                                '18px',
                                            lineHeight:
                                                '24px',
                                            color:
                                                '#514B45',
                                        }}
                                    >
                                        Capture family voices and audio stories.
                                    </Typography>

                                </Box>

                            </Box>

                        </Grid>



                        {/* WRITTEN STORIES */}

                        <Grid
                            size={{
                                xs: 12,
                                sm: 6,
                                md: 3,
                            }}
                            onClick={() =>
                                setActiveApproach(2)
                            }
                            sx={{
                                cursor:
                                    'pointer',
                                py: 4,
                                px: 3,
                                borderRadius:
                                    '20px',

                                border:
                                    activeApproach ===
                                        2
                                        ? '2px solid #b57a586b'
                                        : '2px solid transparent',

                                backgroundColor:
                                    activeApproach ===
                                        2
                                        ? '#f3e9dfc9'
                                        : 'transparent',
                            }}
                        >

                            <Box
                                sx={{
                                    display:
                                        'flex',
                                    flexDirection:
                                        'column',
                                    gap: 3,
                                }}
                            >

                                <Box
                                    sx={{
                                        width:
                                            '64px',
                                        height:
                                            '64px',
                                        display:
                                            'flex',
                                        alignItems:
                                            'center',
                                        justifyContent:
                                            'center',
                                        backgroundColor:
                                            activeApproach ===
                                                2
                                                ? '#B57A58'
                                                : '#EEE2D6',
                                        borderRadius:
                                            '16px',
                                    }}
                                >

                                    <Box
                                        component="img"
                                        src="./book.png"
                                        alt="Written stories"
                                        sx={{
                                            width:
                                                '32px',
                                            height:
                                                '32px',
                                        }}
                                    />

                                </Box>


                                <Box>

                                    <Typography
                                        sx={{
                                            fontFamily:
                                                'Lora, serif',
                                            fontSize:
                                                '24px',
                                            lineHeight:
                                                '28px',
                                            fontWeight:
                                                500,
                                            color:
                                                '#2A2521',
                                        }}
                                    >
                                        Written Stories
                                    </Typography>


                                    <Typography
                                        sx={{
                                            mt: 1.5,
                                            fontFamily:
                                                'Inter, sans-serif',
                                            fontSize:
                                                '18px',
                                            lineHeight:
                                                '24px',
                                            color:
                                                '#514B45',
                                        }}
                                    >
                                        Add your own words to the memories.
                                    </Typography>

                                </Box>

                            </Box>

                        </Grid>



                        {/* FAMILY STORIES */}

                        <Grid
                            size={{
                                xs: 12,
                                sm: 6,
                                md: 3,
                            }}
                            onClick={() =>
                                setActiveApproach(3)
                            }
                            sx={{
                                cursor:
                                    'pointer',
                                py: 4,
                                px: 3,
                                borderRadius:
                                    '20px',

                                border:
                                    activeApproach ===
                                        3
                                        ? '2px solid #b57a586b'
                                        : '2px solid transparent',

                                backgroundColor:
                                    activeApproach ===
                                        3
                                        ? '#f3e9dfc9'
                                        : 'transparent',
                            }}
                        >

                            <Box
                                sx={{
                                    display:
                                        'flex',
                                    flexDirection:
                                        'column',
                                    gap: 3,
                                }}
                            >

                                <Box
                                    sx={{
                                        width:
                                            '64px',
                                        height:
                                            '64px',
                                        display:
                                            'flex',
                                        alignItems:
                                            'center',
                                        justifyContent:
                                            'center',
                                        backgroundColor:
                                            activeApproach ===
                                                3
                                                ? '#B57A58'
                                                : '#EEE2D6',
                                        borderRadius:
                                            '16px',
                                    }}
                                >

                                    <Box
                                        component="img"
                                        src="./pen.png"
                                        alt="Family stories"
                                        sx={{
                                            width:
                                                '32px',
                                            height:
                                                '32px',
                                        }}
                                    />

                                </Box>


                                <Box>

                                    <Typography
                                        sx={{
                                            fontFamily:
                                                'Lora, serif',
                                            fontSize:
                                                '24px',
                                            lineHeight:
                                                '28px',
                                            fontWeight:
                                                500,
                                            color:
                                                '#2A2521',
                                        }}
                                    >
                                        Family Stories
                                    </Typography>


                                    <Typography
                                        sx={{
                                            mt: 1.5,
                                            fontFamily:
                                                'Inter, sans-serif',
                                            fontSize:
                                                '18px',
                                            lineHeight:
                                                '24px',
                                            color:
                                                '#514B45',
                                        }}
                                    >
                                        Share meaningful family stories.
                                    </Typography>

                                </Box>

                            </Box>

                        </Grid>

                    </Grid>

                </Container>

            </Box>


            {/*================= camera roll section 5 ================= */}

            <Box
                component="section"
                sx={{
                    width: '100%',
                    minHeight: '1834px',
                    backgroundColor: '#FAF8F5',
                    overflow: 'hidden',
                    py: {
                        xs: 8,
                        md: 5.5,
                    },
                }}
            >

                {/* IMAGE CARDS STORY */}
                <Container
                    maxWidth={false}
                    sx={{
                        // border: '2px solid red',
                        width: '100%',
                        maxWidth: '1300px',
                        mx: 'auto',
                        px: {
                            xs: 3,
                            md: 0,
                        },
                        mb: 10,
                    }}
                >

                    {/* ================= TITLE ================= */}

                    <Box
                        sx={{
                            width: '100%',
                            maxWidth: '874px',
                            mx: 'auto',
                            textAlign: 'center',
                            mb: {
                                xs: 7,
                                md: 15,
                            },
                        }}
                    >
                        <Typography
                            sx={{
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 500,
                                fontSize: {
                                    xs: '12px',
                                    md: '14px',
                                },
                                lineHeight: '20px',
                                letterSpacing: '0.06em',
                                textTransform: 'uppercase',
                                color: '#B57A58',
                                mb: 1,
                            }}
                        >
                            OPEN YOUR CAMERA ROLL
                        </Typography>

                        <Typography
                            sx={{
                                fontFamily: 'Lora, serif',
                                fontWeight: 500,
                                fontSize: {
                                    xs: '30px',
                                    sm: '38px',
                                    md: '48px',
                                },
                                lineHeight: {
                                    xs: '40px',
                                    md: '60px',
                                },
                                letterSpacing: {
                                    xs: '-0.3px',
                                    md: '-0.6px',
                                },
                                color: '#2A2521',
                            }}
                        >
                            Find a moment that makes you smile.<br />
                            <span style={{ color: '#B57A58' }} >Now tell us the story.</span>
                        </Typography>

                    </Box>

                    {/* image story box */}

                    <Box
                        sx={{
                            // border: '2px solid red',
                            position: 'relative',
                            width: '100%',
                            minHeight: {
                                xs: 'auto',
                                md: '1339px',
                            },
                        }}
                    >

                        {/* line */}
                        {/* <Box
                            sx={{
                                position: 'absolute',
                                top: '400px',
                                left: '25%',
                                width: '50%',
                                height: '180px',
                                pointerEvents: 'none',
                                zIndex: 0,
                            }}
                        >                            
                            <svg
                                width="100%"
                                height="100%"
                                viewBox="0 0 550 180"
                                fill="none"
                                preserveAspectRatio="none"
                            >
                                <path
                                    d="
                                    M 0 0
                                    L 0 70,
                                    C 40 42, 210 45, 320 48
                                    C 420 51, 485 55, 515 155
                                    L 515 210
                                    L 535 "
                                    
                                    stroke="#C87545"
                                    strokeWidth="4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    fill="none"
                                />
                            </svg>
                        </Box> */}

                        {/* image card box 1 */}

                        <Box
                            sx={{
                                // border: '2px solid green',
                                position: 'relative',
                                zIndex: 1,
                                width: {
                                    xs: '100%',
                                    md: '1200px',
                                },
                                display: 'flex',
                                alignItems: 'center',
                                gap: {
                                    xs: 4,
                                    md: 28,
                                },
                                flexDirection: {
                                    xs: 'column',
                                    md: 'row',
                                },
                                mb: {
                                    xs: 8,
                                    md: 0,
                                },
                            }}
                        >

                            {/* IMAGE */}

                            <Box
                                component="img"
                                src="./story1.png"
                                alt="Choose a Memory"
                                sx={{
                                    width: {
                                        xs: '100%',
                                        md: '500px',
                                    },
                                    height: {
                                        xs: '260px',
                                        md: '370px',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: '24px',
                                    display: 'block',
                                    flexShrink: 0,
                                    transition:
                                        'transform 0.4s ease',

                                    '&:hover': {
                                        transform: 'scale(1.02)',
                                    },
                                }}
                            />

                            {/* TEXT BOX */}

                            <Box
                                sx={{
                                    // border: '2px solid red',
                                    display: 'flex',
                                    alignItems: 'flex-start',
                                    gap: '16px',
                                    width: {
                                        xs: '100%',
                                        md: '452px',
                                    },
                                }}
                            >

                                {/* CONTENT */}

                                <Box
                                    sx={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '12px',
                                    }}
                                >

                                    <Typography
                                        sx={{
                                            fontFamily: 'Lora, serif',
                                            textAlign: 'left',
                                            fontWeight: 500,
                                            fontSize: {
                                                xs: '27px',
                                                md: '32px',
                                            },
                                            lineHeight: '40px',
                                            color: '#2A2521',
                                        }}
                                    >
                                        <span style={{
                                            fontFamily: 'Lora, serif',
                                            fontWeight: 500,
                                            fontSize: '35px',
                                            lineHeight: '30px',
                                            color: 'rgba(204, 119, 70, 0.8)',
                                        }}>01</span> Choose a Memory
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontFamily:
                                                'Inter, sans-serif',
                                            textAlign: 'left',
                                            fontWeight: 400,
                                            fontSize: {
                                                xs: '15px',
                                                md: '18px',
                                            },
                                            lineHeight: '150%',
                                            color: '#514B45',
                                            maxWidth: '406px',
                                        }}
                                    >
                                        Start with a photo or video that
                                        makes you smile. Every memory has
                                        a story waiting to be told.
                                    </Typography>

                                </Box>

                            </Box>

                        </Box>

                        {/* image card 2 */}

                        <Box
                            sx={{
                                // border: '2px solid green',
                                position: 'relative',
                                zIndex: 1,
                                width: {
                                    xs: '100%',
                                    md: '1150px',
                                },
                                ml: {
                                    xs: 0,
                                    md: '135px',
                                },
                                mt: {
                                    xs: 0,
                                    md: '207px',
                                },
                                display: 'flex',
                                alignItems: 'center',
                                gap: {
                                    xs: 4,
                                    md: 28,
                                },
                                flexDirection: {
                                    xs: 'column-reverse',
                                    md: 'row',
                                },
                                mb: {
                                    xs: 8,
                                    md: 0,
                                },
                            }}
                        >

                            {/* TEXT BOX */}

                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'flex-start',
                                    gap: '16px',
                                    width: {
                                        xs: '100%',
                                        md: '457px',
                                    },
                                }}
                            >

                                {/* CONTENT */}

                                <Box
                                    sx={{

                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '12px',
                                    }}
                                >

                                    <Typography
                                        sx={{
                                            fontFamily: 'Lora, serif',
                                            textAlign: 'left',
                                            fontWeight: 500,
                                            gap: 5,
                                            fontSize: {
                                                xs: '27px',
                                                md: '32px',
                                            },
                                            lineHeight: '40px',
                                            color: '#2A2521',
                                        }}
                                    >
                                        <span style={{
                                            fontFamily: 'Lora, serif',
                                            fontWeight: 500,
                                            fontSize: '35px',
                                            lineHeight: '30px',
                                            gap: 10,
                                            color: 'rgba(204, 119, 70, 0.8)',
                                        }}>02</span> Add Your Story
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontFamily:
                                                'Inter, sans-serif',
                                            textAlign: 'left',
                                            fontWeight: 400,
                                            fontSize: {
                                                xs: '15px',
                                                md: '18px',
                                            },
                                            lineHeight: '150%',
                                            color: '#514B45',
                                            maxWidth: '313px',
                                        }}
                                    >
                                        Add your voice, words and memories
                                        to tell the story behind the moment.
                                    </Typography>

                                </Box>

                            </Box>


                            {/* IMAGE */}

                            <Box
                                component="img"
                                src="./story2.png"
                                alt="Add Your Story"
                                sx={{
                                    width: {
                                        xs: '100%',
                                        md: '500px',
                                    },
                                    height: {
                                        xs: '260px',
                                        md: '370px',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: '24px',
                                    display: 'block',
                                    flexShrink: 0,
                                    transition:
                                        'transform 0.4s ease',

                                    '&:hover': {
                                        transform: 'scale(1.02)',
                                    },
                                }}
                            />

                        </Box>

                        {/* card image 3 */}
                        <Box
                            sx={{
                                position: 'relative',
                                zIndex: 1,
                                width: {
                                    xs: '100%',
                                    md: '1200px',
                                },
                                mt: {
                                    xs: 0,
                                    md: '208px',
                                },
                                display: 'flex',
                                alignItems: 'center',
                                gap: {
                                    xs: 4,
                                    md: 28,
                                },
                                flexDirection: {
                                    xs: 'column',
                                    md: 'row',
                                },
                            }}
                        >

                            {/* IMAGE */}

                            <Box
                                component="img"
                                src="./story3.png"
                                alt="Share with Family"
                                sx={{
                                    width: {
                                        xs: '100%',
                                        md: '500px',
                                    },
                                    height: {
                                        xs: '260px',
                                        md: '370px',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: '24px',
                                    display: 'block',
                                    flexShrink: 0,
                                    transition:
                                        'transform 0.4s ease',

                                    '&:hover': {
                                        transform: 'scale(1.02)',
                                    },
                                }}
                            />


                            {/* TEXT */}

                            <Box
                                sx={{
                                    display: 'flex',
                                    textAlign: 'left',
                                    gap: '16px',
                                    width: {
                                        xs: '100%',
                                        md: '408px',
                                    },
                                }}
                            >
                                {/* CONTENT */}

                                <Box
                                    sx={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '12px',
                                    }}
                                >

                                    <Typography
                                        sx={{
                                            fontFamily: 'Lora, serif',
                                            fontWeight: 500,
                                            fontSize: {
                                                xs: '27px',
                                                md: '32px',
                                            },
                                            lineHeight: '40px',
                                            color: '#2A2521',
                                        }}
                                    ><span style={{
                                        fontFamily: 'Lora, serif',
                                        fontWeight: 500,
                                        fontSize: '35px',
                                        lineHeight: '30px',
                                        gap: 10,
                                        color: 'rgba(204, 119, 70, 0.8)',
                                    }}>03</span>      Share with Family
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontFamily:
                                                'Inter, sans-serif',
                                            fontWeight: 400,
                                            textAlign: 'left',
                                            fontSize: {
                                                xs: '15px',
                                                md: '18px',
                                            },
                                            lineHeight: '150%',
                                            color: '#514B45',
                                            maxWidth: '356px',
                                        }}
                                    >
                                        Share meaningful stories with your
                                        family and create a collection that
                                        grows for generations.
                                    </Typography>

                                </Box>

                            </Box>

                        </Box>

                    </Box>

                </Container>

                {/* MEMORY TIMELINE / RECORDING */}
                <Box
                    component="section"
                    sx={{
                        width: '100%',
                        minHeight: { xs: 'auto', md: '759px' },
                        py: { xs: 4, sm: 6, md: 8 },
                        px: { xs: 2, sm: 3, md: 4 },
                        boxSizing: 'border-box',
                    }}
                >
                    <Box
                        sx={{
                            maxWidth: '1450px',
                            minHeight: { xs: 'auto', md: '620px' },
                            height: { xs: 'auto', md: '620px' },
                            mx: 'auto',
                            display: 'flex',
                            flexDirection: { xs: 'column', md: 'row' },
                            overflow: 'hidden',
                            backgroundColor: '#F7F3EA',
                            border: '1px solid #E1DAD2',
                            borderRadius: { xs: '16px', sm: '20px', md: '24px' },
                            boxShadow: '0px 16px 64px rgba(171, 138, 116, 0.04)',
                        }}
                    >

                        {/* image */}
                        <Box
                            sx={{
                                width: { xs: '100%', md: '43%' },
                                height: { xs: '300px', sm: '400px', md: '615px' },
                                flexShrink: 0,
                                position: 'relative',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                overflow: 'hidden',
                                backgroundColor: '#F7F3EA',
                            }}
                        >
                            <Box
                                component="img"
                                src="./story4.png"
                                alt="Memory"
                                sx={{
                                    height: '100%',
                                    ml: { xs: 0, md: -34, },
                                    display: 'block',
                                    objectFit: 'contain',
                                    objectPosition: 'center',
                                }}
                            />
                        </Box>

                        <Box
                            sx={{
                                width: { xs: '100%', md: '57%' },
                                position: 'relative',
                                px: { xs: 2.5, sm: 4, md: 5 },
                                py: { xs: 3, sm: 4, md: 5 },
                                backgroundColor: '#FEF9F2',
                                boxSizing: 'border-box',
                            }}
                        >
                            <Typography
                                sx={{
                                    mt: { xs: 0, md: 3 },
                                    textAlign: 'left',
                                    fontFamily: 'Lora, serif',
                                    fontSize: { xs: '28px', sm: '34px', md: '42px' },
                                    lineHeight: { xs: 1.25, sm: 1.2, md: 1.15 },
                                    fontWeight: 500,
                                    color: '#2A2521',
                                }}
                            >
                                I remember the first time I held you.
                            </Typography>

                            <Typography
                                sx={{
                                    mt: { xs: 2, sm: 2.5 },
                                    textAlign: 'left',
                                    maxWidth: '669px',
                                    fontSize: { xs: '14px', sm: '15px', md: '16px' },
                                    lineHeight: 1.7,
                                    color: '#514B45',
                                }}
                            >
                                You were so tiny I was almost scared to pick you up.
                                I remember looking at your little fingers and thinking how
                                perfect you were. Everyone was fussing, but I barely noticed.
                                You won’t remember that day, but I always will.
                            </Typography>

                            <Box
                                sx={{
                                    mt: { xs: 3, sm: 3.5, md: 4 },
                                    width: '100%',
                                    p: { xs: 1.5, sm: 2, md: 2.5 },
                                    backgroundColor: '#ecddcdb5',
                                    borderRadius: '16px',
                                    boxSizing: 'border-box',
                                }}
                            >
                                <audio
                                    ref={voiceAudioRef}
                                    src="./audio.wav"
                                    onTimeUpdate={voiceHandleTimeUpdate}
                                    onLoadedMetadata={voiceHandleLoadedMetadata}
                                    onEnded={voiceHandleEnded}
                                />

                                <Typography
                                    sx={{
                                        textAlign: 'left',
                                        fontSize: { xs: '10px', sm: '11px', md: '12px' },
                                        lineHeight: '15px',
                                        fontWeight: 600,
                                        letterSpacing: { xs: '1.2px', md: '1.8px' },
                                        textTransform: 'uppercase',
                                        color: '#6D4E3C',
                                    }}
                                >
                                    Voice Recording · {voiceFormatTime(voiceDuration)}
                                </Typography>

                                <Box
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: { xs: 1, sm: 1.5, md: 2 },
                                        mt: 2,
                                        width: '100%',
                                    }}
                                >
                                    <IconButton
                                        onClick={voiceToggleAudio}
                                        sx={{
                                            width: { xs: 38, sm: 42, md: 44 },
                                            height: { xs: 38, sm: 42, md: 44 },
                                            flexShrink: 0,
                                            backgroundColor: '#B57A58',
                                            color: '#fff',
                                            '&:hover': {
                                                backgroundColor: '#A86E4D',
                                            },
                                        }}
                                    >
                                        {voiceIsPlaying ? (
                                            <Pause sx={{ fontSize: { xs: 19, md: 22 } }} />
                                        ) : (
                                            <PlayArrow sx={{ fontSize: { xs: 21, md: 24 } }} />
                                        )}
                                    </IconButton>

                                    <Box
                                        ref={voiceWaveRef}
                                        onClick={voiceHandleWaveClick}
                                        sx={{
                                            flex: 1,
                                            minWidth: 0,
                                            height: { xs: '45px', sm: '52px', md: '59px' },
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: { xs: '3px', sm: '5px', md: '7.5px' },
                                            overflow: 'hidden',
                                            cursor: 'pointer',
                                        }}
                                    >
                                        {[
                                            5, 9, 14, 7, 18, 10, 22, 13, 8, 17,
                                            11, 20, 14, 9, 18, 12, 24, 15, 10, 19,
                                            8, 16, 22, 12, 18, 9, 14, 20, 11, 17,
                                            8, 13, 19, 10, 23, 15, 9, 18, 12, 20,
                                            8, 16, 11, 22, 14, 9, 18, 12, 20, 8,
                                            15, 11, 19, 13, 9, 17, 22, 10, 15, 8,
                                        ].map((height, index) => {
                                            const progress =
                                                voiceDuration > 0
                                                    ? (voiceCurrentTime / voiceDuration) * 100
                                                    : 0;

                                            const active =
                                                (index / 60) * 100 <= progress;

                                            return (
                                                <Box
                                                    key={index}
                                                    sx={{
                                                        width: { xs: '2px', sm: '2.5px', md: '3px' },
                                                        height: `${height}px`,
                                                        flexShrink: 0,
                                                        borderRadius: '10px',
                                                        backgroundColor: active
                                                            ? '#B57A58'
                                                            : 'rgba(181, 159, 146, 0.91)',
                                                        transition: 'background-color 0.15s ease',
                                                        ...(voiceIsPlaying && {
                                                            animation:
                                                                'voiceWave 0.8s ease-in-out infinite alternate',
                                                            animationDelay: `${index * 0.02}s`,
                                                        }),
                                                        '@keyframes voiceWave': {
                                                            from: {
                                                                transform: 'scaleY(0.75)',
                                                            },
                                                            to: {
                                                                transform: 'scaleY(1.15)',
                                                            },
                                                        },
                                                    }}
                                                />
                                            );
                                        })}
                                    </Box>

                                    <Typography
                                        sx={{
                                            mt: 0.5,
                                            flexShrink: 0,
                                            fontSize: { xs: '10px', sm: '11px', md: '12px' },
                                            lineHeight: '16px',
                                            color: '#514B45',
                                        }}
                                    >
                                        {voiceFormatTime(voiceCurrentTime)}
                                    </Typography>
                                </Box>
                            </Box>

                            <Box sx={{ mt: { xs: 3, sm: 3.5, md: 4 } }}>
                                <Typography
                                    sx={{
                                        textAlign: 'left',
                                        fontSize: '10px',
                                        lineHeight: '20px',
                                        fontWeight: 600,
                                        letterSpacing: '0.2em',
                                        textTransform: 'uppercase',
                                        color: '#B57A58',
                                    }}
                                >
                                    Story Timeline
                                </Typography>

                                <Stack
                                    spacing={{ xs: 2.5, sm: 3.5, md: 5 }}
                                    sx={{ mt: 1.5 }}
                                >
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 1.5,
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                width: { xs: 35, sm: 40 },
                                                flexShrink: 0,
                                                fontSize: '15px',
                                                fontWeight: 500,
                                                color: '#B57A58',
                                            }}
                                        >
                                            2005
                                        </Typography>

                                        <Box
                                            sx={{
                                                width: 6,
                                                height: 6,
                                                flexShrink: 0,
                                                borderRadius: '50%',
                                                backgroundColor: '#B57A58',
                                            }}
                                        />

                                        <Typography
                                            sx={{
                                                fontSize: { xs: '13px', sm: '14px' },
                                                color: '#241C14',
                                            }}
                                        >
                                            The First Time I Held You
                                        </Typography>
                                    </Box>

                                    <Box
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 1.5,
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                width: { xs: 35, sm: 40 },
                                                flexShrink: 0,
                                                fontSize: '15px',
                                                fontWeight: 500,
                                                color: '#B57A58',
                                            }}
                                        >
                                            2011
                                        </Typography>

                                        <Box
                                            sx={{
                                                width: 6,
                                                height: 6,
                                                flexShrink: 0,
                                                borderRadius: '50%',
                                                backgroundColor: '#B57A58',
                                            }}
                                        />

                                        <Typography
                                            sx={{
                                                fontSize: { xs: '13px', sm: '14px' },
                                                color: '#241C14',
                                            }}
                                        >
                                            That Cuddle
                                        </Typography>
                                    </Box>

                                    <Box
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 1.5,
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                width: { xs: 35, sm: 40 },
                                                flexShrink: 0,
                                                fontSize: '15px',
                                                fontWeight: 500,
                                                color: '#927c71',
                                            }}
                                        >
                                            2026
                                        </Typography>

                                        <Box
                                            sx={{
                                                width: 6,
                                                height: 6,
                                                flexShrink: 0,
                                                borderRadius: '50%',
                                                backgroundColor: '#927c71',
                                            }}
                                        />

                                        <Typography
                                            sx={{
                                                fontSize: { xs: '13px', sm: '14px' },
                                                fontWeight: 300,
                                                color: '#927c71',
                                            }}
                                        >
                                            Today
                                        </Typography>

                                        <Box
                                            sx={{
                                                ml: 'auto',
                                                px: 1,
                                                py: 0.25,
                                                flexShrink: 0,
                                                borderRadius: '100px',
                                                backgroundColor: '#F2E9DE',
                                            }}
                                        >
                                            <Typography
                                                sx={{
                                                    fontSize: '12px',
                                                    fontWeight: 600,
                                                    color: '#B57A58',
                                                }}
                                            >
                                                Upcoming
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Stack>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Box>


            {/* ================= STORYTELLER SECTION 6 ================= */}
            <Box
                component="section"
                sx={{
                    width: '100%',
                    minHeight: { xs: 'auto', md: '792px' },
                    py: { xs: 7, md: 12 },
                    backgroundColor: '#4C3427',
                    overflow: 'hidden',
                }}
            >
                <Container maxWidth={false} sx={{ maxWidth: '1400px' }}>
                    {/* TITLE */}
                    <Stack alignItems="center" spacing={1.8} textAlign="center">
                        <Typography
                            sx={{
                                fontSize: { xs: '12px', md: '14px' },
                                fontWeight: 500,
                                lineHeight: '20px',
                                letterSpacing: '0.06em',
                                textTransform: 'uppercase',
                                color: '#ecaa84',
                            }}
                        >
                            Your Storyteller
                        </Typography>

                        <Typography
                            sx={{
                                maxWidth: '1400px',
                                fontFamily: 'Lora, serif',
                                fontSize: { xs: '32px', sm: '40px', md: '56px' },
                                fontWeight: 500,
                                lineHeight: { xs: 1.25, md: '60px' },
                                color: '#F7F3EA',
                                textAlign: 'center'
                            }}
                        >
                            AI that helps you{' '} <br />
                            <span style={{ color: '#ecaa84' }}>remember</span> more.
                        </Typography>
                    </Stack>

                    {/* CONTENT */}
                    <Stack
                        direction={{ xs: 'column', md: 'row' }}
                        alignItems="center"
                        justifyContent="center"
                        spacing={{ xs: 6, md: 10, lg: 18 }}
                        sx={{ mt: { xs: 6, md: 7.5 } }}
                    >
                        {/* LEFT CONTENT */}
                        <Stack sx={{ width: { xs: '100%', md: '511px' } }}>
                            <Typography
                                sx={{
                                    fontFamily: 'Lora, serif',
                                    fontSize: { xs: '30px', md: '36px' },
                                    fontWeight: 500,
                                    lineHeight: { xs: '40px', md: '44px' },
                                    color: '#F7F3EA',
                                    textAlign: 'left',
                                }}
                            >
                                Meet Your Storyteller
                            </Typography>

                            {/* STORYTELLER LIST */}
                            <Stack
                                sx={{
                                    mt: 5,
                                    position: 'relative',
                                    gap: { xs: 3.5, md: 4.5 },
                                    pl: { xs: 2, md: 3.5 },
                                    borderLeft: '2px dashed #a3a3a2',
                                }}
                            >
                                {/* ORANGE MOVING LINE */}
                                <Box
                                    sx={{
                                        position: 'absolute',
                                        left: '-1px',
                                        top: `${activeStoryteller * 25}%`,
                                        width: '3px',
                                        height: '25%',
                                        backgroundColor: '#B57A58',
                                        transition: 'top 0.8s ease',
                                        zIndex: 2,
                                    }}
                                />

                                {storytellers.map((storyteller, index) => (
                                    <Box
                                        key={storyteller.title}
                                        onClick={() => setActiveStoryteller(index)}
                                        sx={{ cursor: 'pointer' }}
                                    >
                                        <Typography
                                            sx={{
                                                fontFamily: 'Lora, serif',
                                                fontSize: { xs: '21px', md: '25px' },
                                                fontWeight: 500,
                                                textAlign: 'left',
                                                color:
                                                    activeStoryteller === index
                                                        ? '#c48e6f'
                                                        : '#F2E9DE',
                                                opacity:
                                                    activeStoryteller === index ? 1 : 0.5,
                                                transition: 'all 0.4s ease',
                                            }}
                                        >
                                            {storyteller.title}
                                        </Typography>

                                        <Box
                                            sx={{
                                                display: 'grid',
                                                textAlign: 'left',
                                                gridTemplateRows:
                                                    activeStoryteller === index
                                                        ? '1fr'
                                                        : '0fr',
                                                transition:
                                                    'grid-template-rows 0.5s ease',
                                            }}
                                        >
                                            <Box sx={{ overflow: 'hidden' }}>
                                                <Typography
                                                    sx={{
                                                        mt: 1,
                                                        maxWidth: '446px',
                                                        fontFamily: 'Inter, sans-serif',
                                                        fontSize: { xs: '15px', md: '18px' },
                                                        fontWeight: 300,
                                                        lineHeight: { xs: '25px', md: '30px' },
                                                        color: '#F7F3EA',
                                                    }}
                                                >
                                                    {storyteller.description}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </Box>
                                ))}
                            </Stack>
                        </Stack>

                        {/* RIGHT IMAGE */}
                        <Box
                            component="img"
                            src={`StoryTeller1.png`}
                            alt="Family Story"
                            sx={{
                                width: { xs: '400px', sm: '500px', md: '600px', lg: '700px' },
                                height: { xs: '280px', sm: '350px', md: '450px', lg: '500px' },
                                objectFit: 'cover',
                                display: 'block',
                                position: 'relative',
                                animation: 'float 3s ease-in-out infinite',
                                '@keyframes float': {
                                    '0%': { top: '0px' },
                                    '50%': { top: '-12px' },
                                    '100%': { top: '0px' },
                                },
                                transition: 'transform 0.4s ease',
                                '&:hover': { transform: 'scale(1.08)' },
                            }}
                        />
                    </Stack>
                </Container>
            </Box>

            {/* ================= MOBILE APP SECTION 7 ================= */}

            <Box
                component="section"
                sx={{
                    backgroundColor: '#f8f6f5b1',
                    width: '100%',
                    minHeight: { xs: 'auto', md: '919px' },
                    py: { xs: 7, sm: 9, md: 17.5 },
                    overflow: 'hidden',
                }}
            >
                <Container
                    maxWidth={false}
                    sx={{
                        width: '100%',
                        maxWidth: '1400px',
                        mx: 'auto',
                        px: { xs: 2.5, sm: 4, md: 5, lg: 6 },
                    }}
                >
                    <Stack
                        direction={{ xs: 'column', md: 'row' }}
                        alignItems="center"
                        justifyContent="center"
                        spacing={{ xs: 6, md: 5, lg: 8 }}
                    >
                        {/* LEFT CONTENT */}
                        <Stack
                            sx={{
                                width: { xs: '100%', md: '55%', lg: '620px' },
                                maxWidth: '620px',
                                gap: { xs: 4, md: '36px' },
                            }}
                        >
                            {/* Heading */}
                            <Stack spacing={{ xs: 2.5, md: 3 }}>
                                <Stack spacing={{ xs: 1, md: '10px' }}>
                                    <Typography
                                        sx={{
                                            fontWeight: 400,
                                            fontSize: { xs: '12px', sm: '13px', md: '14px' },
                                            lineHeight: '20px',
                                            letterSpacing: '0.08em',
                                            textTransform: 'uppercase',
                                            color: '#A15332',
                                        }}
                                    >
                                        Download App
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontFamily: 'Lora',
                                            fontWeight: 500,
                                            fontSize: { xs: '32px', sm: '38px', md: '48px' },
                                            lineHeight: { xs: '42px', sm: '48px', md: '60px' },
                                            color: '#2A2521',
                                        }}
                                    >
                                        Start your{' '}
                                        <span style={{ color: '#A15332' }}>
                                            family's story today.
                                        </span>
                                    </Typography>
                                </Stack>

                                <Typography
                                    sx={{
                                        fontSize: { xs: '15px', sm: '16px', md: '18px' },
                                        lineHeight: { xs: '25px', sm: '27px', md: '30px' },
                                        color: '#323028',
                                        maxWidth: '650px',
                                    }}
                                >
                                    Download SayAfter and turn your photos, videos and
                                    moments into meaningful family stories you can share
                                    and relive for generations.
                                </Typography>
                            </Stack>

                            {/* APP STORE */}
                            <Stack spacing={3}>
                                <Stack
                                    direction={{ xs: 'column', sm: 'row' }}
                                    alignItems={{ xs: 'flex-start', sm: 'center' }}
                                    spacing={2}
                                >
                                    <Box
                                        component="img"
                                        src={`appstore.svg`}
                                        alt="Download on App Store"
                                        sx={{
                                            width: { xs: '145px', sm: '155px', md: '168.1px' },
                                            height: 'auto',
                                            transition: 'transform 0.5s ease',
                                            '&:hover': { transform: 'scale(1.03)' },
                                        }}
                                    />

                                    <Box
                                        component="img"
                                        src={`playstore.svg`}
                                        alt="Get it on Google Play"
                                        sx={{
                                            width: { xs: '145px', sm: '155px', md: '168.2px' },
                                            height: 'auto',
                                            transition: 'transform 0.5s ease',
                                            '&:hover': { transform: 'scale(1.03)' },
                                        }}
                                    />
                                </Stack>

                                {/* SECURITY */}
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    spacing={1.2}
                                    sx={{
                                        borderTop: '2px solid rgba(36, 28, 20, 0.44)',
                                        pt: { xs: 2, md: 3 },
                                    }}
                                >
                                    <Typography sx={{ fontSize: '14px', color: '#A15332' }}>
                                        🛡️
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: { xs: '12px', sm: '13px', md: '14px' },
                                            lineHeight: '20px',
                                            color: 'rgba(50, 48, 40, 0.8)',
                                        }}
                                    >
                                        Your family stories, preserved securely.
                                        End-to-end encrypted.
                                    </Typography>
                                </Stack>

                                {/* RATINGS */}
                                <Stack
                                    direction="row"
                                    spacing={{ xs: 3, sm: 5 }}
                                    sx={{ flexWrap: 'wrap', rowGap: 2 }}
                                >
                                    <Box>
                                        <Typography sx={{ fontSize: { xs: '16px', md: '18px' }, color: '#B8722A' }}>
                                            ★★★★★
                                        </Typography>
                                        <Typography sx={{ fontSize: { xs: '12px', md: '14px' }, color: '#241c148b' }}>
                                            <span style={{ color: '#050301f7' }}>4.9</span> on App Store
                                        </Typography>
                                    </Box>

                                    <Box>
                                        <Typography sx={{ fontSize: { xs: '16px', md: '18px' }, color: '#B8722A' }}>
                                            ★★★★★
                                        </Typography>
                                        <Typography sx={{ fontSize: { xs: '12px', md: '14px' }, color: '#241c148b' }}>
                                            <span style={{ color: '#050301f7' }}>4.8</span> on Google Play
                                        </Typography>
                                    </Box>
                                </Stack>
                            </Stack>
                        </Stack>

                        {/* RIGHT PHONE */}
                        <Box
                            sx={{
                                width: { xs: '100%', sm: '450px', md: '45%', lg: '495px' },
                                height: { xs: '500px', sm: '580px', md: '639px' },
                                position: 'relative',
                                flexShrink: 0,
                            }}
                        >
                            <Box
                                component="img"
                                src={`mobile.png`}
                                alt="SayAfter app"
                                sx={{
                                    position: 'absolute',
                                    width: { xs: '300px', sm: '360px', md: '420px', lg: '460px' },
                                    maxWidth: '100%',
                                    height: 'auto',
                                    left: '50%',
                                    top: '50%',
                                    transform: 'translate(-50%, -50%)',
                                    objectFit: 'contain',
                                }}
                            />
                        </Box>
                    </Stack>
                </Container>
            </Box>
            {/* ================= Built on Trust Section 8 ================= */}

            <Box
                component="section"
                sx={{
                    width: '100%',
                    minHeight: '557px',
                    backgroundColor: '#f8f6f5b1',
                    py: { xs: 8, md: 0 },
                }}
            >
                <Container
                    maxWidth={false}
                    sx={{
                        // border: '2px solid green',
                        maxWidth: 'calc(100% - 40px)',
                        mx: 'auto',
                        p: 0,
                    }}
                >
                    <Stack
                        spacing={{ xs: 7, md: 8 }}
                    >
                        {/* TITLE */}

                        <Stack
                            spacing={3}
                            sx={{
                                alignItems: 'center',
                                // border: '2px solid green',
                                maxWidth: '100%',
                            }}
                        >
                            <Typography
                                sx={{
                                    width: '100%',
                                    fontWeight: 500,
                                    fontSize: '14px',
                                    lineHeight: '20px',
                                    textAlign: 'center',
                                    letterSpacing: '0.06em',
                                    textTransform: 'uppercase',
                                    color: '#B57A58',
                                }}
                            >
                                Built on Trust
                            </Typography>

                            <Typography
                                sx={{
                                    width: '690px',
                                    maxWidth: '100%',
                                    fontFamily: 'Lora',
                                    fontWeight: 500,
                                    fontSize: {
                                        xs: '34px',
                                        sm: '40px',
                                        md: '48px',
                                    },
                                    lineHeight: {
                                        xs: '44px',
                                        sm: '50px',
                                        md: '60px',
                                    },
                                    textAlign: 'center',
                                    letterSpacing: '-0.6px',
                                    color: '#2A2521',
                                }}
                            >
                                These are your family's stories, <br />
                                <span style={{ color: '#B57A58' }} >ready to be relived for generations.</span>
                            </Typography>
                        </Stack>

                        {/* TRUST CARDS */}

                        <Stack
                            direction={{ xs: 'column', md: 'row' }}
                            alignItems="center"
                            justifyContent="center"
                            spacing={{ xs: 7, md: 20 }}
                            sx={{
                                // border:'2px solid green',
                                width: '100%',
                            }}
                        >
                            {trustData.map((item, index) => (
                                <Stack
                                    key={index}
                                    spacing={2}
                                    sx={{
                                        alignItems: 'center',
                                        // border:'2px solid red',
                                        width: {
                                            xs: '100%',
                                            md: index === 1
                                                ? '366px'
                                                : '412px',
                                            '&:hover': { color: '#B57A58', cursor: 'pointer' }
                                        },
                                        maxWidth: '366px',
                                    }}
                                >
                                    {/* ICON */}

                                    <Box
                                        sx={{

                                            boxSizing: 'border-box',
                                            width: '48px',
                                            height: '48px',
                                            minWidth: '48px',
                                            display: 'flex',
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            p: '12px',
                                            backgroundColor: item.bg,
                                            border:
                                                `1px solid ${item.border}`,
                                            borderRadius: '1000px',
                                            color: item.iconColor,
                                        }}
                                    >
                                        {React.cloneElement(item.icon, {
                                            sx: {

                                                width: '24px',
                                                height: '24px',
                                                color: item.iconColor,
                                            },
                                        })}
                                    </Box>

                                    {/* TEXT */}

                                    <Stack
                                        spacing={2}
                                        sx={{
                                            width: '100%',
                                            minHeight: '133px',
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                fontFamily: 'Lora',
                                                fontWeight: 500,
                                                fontSize: '32px',
                                                lineHeight: '40px',
                                                textAlign: 'center',
                                                color: '#241C14',
                                                '&:hover': { color: '#B57A58', cursor: 'pointer' }
                                            }}
                                        >
                                            {item.title}
                                        </Typography>

                                        <Typography
                                            sx={{
                                                width: '100%',
                                                fontFamily: 'Inter',
                                                fontWeight: 400,
                                                fontSize: '18px',
                                                lineHeight: '27px',
                                                textAlign: 'center',
                                                color: '#323028',
                                            }}
                                        >
                                            {item.description}
                                        </Typography>
                                    </Stack>
                                </Stack>
                            ))}
                        </Stack>
                    </Stack>
                </Container>
            </Box>

            {/* ================= STORYTELLER GUIDE SECTION 9 ================= */}

            <Box
                sx={{
                    width: '100%',
                    backgroundColor: '#F8F4EE',
                    py: { xs: 6, md: 10 },
                    px: { xs: 2, sm: 3, md: 5, lg: 4 },
                }}
            >
                <Container
                    maxWidth={false}
                    sx={{
                        margin: '0 auto',
                    }}
                >

                    {/* Small Heading */}
                    <Typography
                        sx={{
                            textAlign: 'left',
                            fontSize: '12px',
                            fontWeight: 600,
                            letterSpacing: '1.5px',
                            color: '#B8734F',
                            textTransform: 'uppercase',
                            mb: 1.5,
                        }}
                    >
                        Beyond the Stories
                    </Typography>

                    {/* Main Heading */}
                    <Typography
                        sx={{
                            fontFamily: 'Lora',
                            textAlign: 'left',
                            fontSize: {
                                xs: '38px',
                                sm: '44px',
                                md: '56px',
                            },
                            lineHeight: 1.1,
                            fontWeight: 400,
                            color: '#1E1B19',
                            mb: 3,
                        }}
                    >
                        The Storyteller Guide
                    </Typography>

                    {/* Categories + Search */}
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: 2,
                            mb: 5,
                            flexWrap: 'wrap',
                        }}
                    >

                        {/* Category Buttons */}
                        <Box
                            sx={{
                                display: 'flex',
                                gap: 1.5,
                                flexWrap: 'wrap',
                            }}
                        >
                            {[
                                'All',
                                'Memory Sharing',
                                'Family Traditions',
                                'Storytelling Tips',
                            ].map((category) => (
                                <Button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    sx={{
                                        minWidth: 'auto',
                                        px: 2.5,
                                        py: 1,
                                        borderRadius: '30px',
                                        backgroundColor:
                                            selectedCategory === category
                                                ? '#B97852'
                                                : '#EAE5DF',
                                        color:
                                            selectedCategory === category
                                                ? '#FFFFFF'
                                                : '#4B4540',
                                        fontFamily: 'Arial',
                                        fontSize: '13px',
                                        fontWeight: 500,
                                        textTransform: 'none',

                                        '&:hover': {
                                            backgroundColor:
                                                selectedCategory === category
                                                    ? '#B97852'
                                                    : '#DED8D1',
                                        },
                                    }}
                                >
                                    {category}
                                </Button>
                            ))}
                        </Box>


                        {/* Search */}
                        <TextField
                            placeholder="Search Articles..."
                            variant="outlined"
                            size="small"
                            value={searchArticle}
                            onChange={(e) => setSearchArticle(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchIcon
                                            sx={{
                                                fontSize: 18,
                                                color: '#dc7b04',
                                            }}
                                        />
                                    </InputAdornment>
                                ),
                            }}
                            sx={{
                                width: {
                                    xs: '100%',
                                    sm: '250px',

                                },
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: '30px',
                                    backgroundColor: '#FFFFFF',
                                    fontFamily: 'Arial',
                                    fontSize: '12px',

                                    '& fieldset': {
                                        borderColor: '#E3DDD6',
                                    },

                                    '&:hover fieldset': {
                                        borderColor: '#D3C8BD',
                                    },

                                    '&.Mui-focused fieldset': {
                                        borderColor: '#B97852',
                                    },
                                },
                            }}
                        />

                    </Box>

                    {/* Articles */}
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: '1fr',
                                md: 'repeat(3, 1fr)',
                            },
                            gap: {
                                xs: 4,
                                md: 3.2,
                            },
                        }}
                    >
                        {filteredArticles.map((article) => (
                            <Box key={article.id}
                                sx={{
                                    cursor: 'pointer',
                                    transition: 'transform 0.5s ease',
                                    '&:hover': {
                                        transform: 'translateY(-4px)',
                                    },

                                    '&:hover img': {
                                        transform: 'scale(1.05)',
                                    },
                                }}>

                                {/* Image */}
                                <Box
                                    sx={{
                                        width: '100%',
                                        height: {
                                            xs: '230px',
                                            md: '225px',
                                        },
                                        borderRadius: '16px',
                                        overflow: 'hidden',
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src={article.image}
                                        alt={article.title}
                                        sx={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            display: 'block',
                                            transition: 'transform 0.6s ease',
                                        }}
                                    />
                                </Box>

                                {/* Category */}
                                <Typography
                                    sx={{

                                        mt: 2,
                                        textAlign: 'left',
                                        fontSize: '11px',
                                        fontWeight: 600,
                                        letterSpacing: '1px',
                                        color: '#B8734F',
                                        textTransform: 'uppercase',
                                    }}
                                >
                                    {article.category} • {article.readTime}
                                </Typography>

                                {/* Title */}
                                <Typography
                                    sx={{
                                        mt: 1,
                                        textAlign: 'left',
                                        fontFamily: 'Lora',
                                        fontSize: {
                                            xs: '21px',
                                            md: '24px',
                                        },
                                        lineHeight: 1.2,
                                        color: '#171513',
                                    }}
                                >
                                    {article.title}
                                </Typography>

                                {/* Description */}
                                <Typography
                                    sx={{
                                        mt: 2.5,
                                        textAlign: 'left',
                                        fontSize: '15px',
                                        lineHeight: 1.5,
                                        color: '#706A65',
                                    }}
                                >
                                    {article.description}
                                </Typography>

                            </Box>
                        ))}

                        {/* No Result */}
                        {filteredArticles.length === 0 && (
                            <Typography
                                sx={{
                                    gridColumn: '1 / -1',
                                    textAlign: 'center',
                                    fontFamily: 'Arial',
                                    fontSize: '14px',
                                    color: '#706A65',
                                    py: 5,
                                }}
                            >
                                No articles found.
                            </Typography>
                        )}
                    </Box>

                </Container>
            </Box>

            {/* ================= COMMON QUESTIONS - SECTION 10 ================= */}

            <Box
                component="section"
                sx={{
                    width: '100%',
                    backgroundColor: '#f8f8f8c8',
                    py: { xs: 8, sm: 10, md: 12 },
                    px: { xs: 2, sm: 3, md: 5, lg: 8 },
                }}
            >
                <Box
                    sx={{
                        maxWidth: '1000px',
                        mx: 'auto',
                    }}
                >
                    {/* Section Heading */}
                    <Box
                        sx={{
                            textAlign: 'center',
                            mb: { xs: 5, md: 7 },
                        }}
                    >
                        <Typography
                            sx={{
                                fontSize: { xs: '13px', md: '14px' },
                                fontWeight: 600,
                                letterSpacing: '1.5px',
                                color: '#8C5A3C',
                                mb: 2,
                            }}
                        >
                            COMMON QUESTIONS
                        </Typography>

                        <Typography
                            component="h2"
                            sx={{
                                fontFamily: 'Lora',
                                fontSize: {
                                    xs: '30px',
                                    sm: '36px',
                                    md: '50px',
                                },
                                lineHeight: 1.2,
                                fontWeight: 500,
                                color: '#2B2B2B',
                                mb: 2,
                            }}
                        >
                            Everything You Need to Know About SayAfter
                        </Typography>

                        <Typography
                            sx={{
                                maxWidth: '680px',
                                mx: 'auto',
                                fontSize: {
                                    xs: '15px',
                                    md: '17px',
                                },
                                lineHeight: 1.7,
                                color: '#5F5751',
                            }}
                        >
                            Simple answers to help you get started capturing and
                            sharing your family's voice stories.
                        </Typography>
                    </Box>

                    {/* FAQ LIST */}
                    <Box>
                        {faqData.map((faq, index) => {
                            const isOpen = openFaq === index;

                            return (
                                <Box
                                    key={faq.question}
                                    sx={{
                                        border: '1px solid #CFC2B6',
                                        my: 2,
                                        borderRadius: '15px',
                                        overflow: 'hidden',
                                        backgroundColor: isOpen
                                            ? '#F2E9DE'
                                            : '#FFFFFF',


                                        transition: 'background-color 0.5s ease,transform 0.5s ease',

                                        '&:hover': {
                                            backgroundColor: '#F2E9DE',
                                            transform: 'translateY(-2px)',
                                        },
                                    }}
                                >
                                    {/* Question */}
                                    <Box
                                        onClick={() =>
                                            setOpenFaq(isOpen ? null : index)
                                        }
                                        sx={{
                                            minHeight: '70px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            cursor: 'pointer',
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                fontSize: {
                                                    xs: '14px',
                                                    md: '16px',
                                                },
                                                ml: 3,
                                                fontWeight: 600,
                                                color: '#2B2B2B',
                                                color: isOpen
                                                    ? '#aa6033'
                                                    : '#2B2B2B',

                                                transition: 'color 0.3s ease',

                                            }}
                                        >
                                            {faq.question}
                                        </Typography>

                                        <IconButton
                                            disableRipple
                                            sx={{
                                                border: '2px solid #2b2b2b2a',
                                                m: 2,
                                                width: '36px',
                                                height: '36px',
                                                flexShrink: 0,
                                                color: '#2B2B2B',
                                            }}
                                        >
                                            {isOpen ? (
                                                <CloseIcon
                                                    sx={{
                                                        fontSize: '22px',
                                                    }}
                                                />
                                            ) : (
                                                <AddIcon
                                                    sx={{
                                                        fontSize: '22px',
                                                    }}
                                                />
                                            )}
                                        </IconButton>
                                    </Box>

                                    {/* Answer */}
                                    <Box
                                        sx={{
                                            display: 'grid',
                                            gridTemplateRows: isOpen ? '1fr' : '0fr',
                                            transition:
                                                'grid-template-rows 0.4s ease',
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                overflow: 'hidden',
                                                backgroundColor: '#FFFFFF',
                                            }}
                                        >
                                            <Typography
                                                sx={{
                                                    textAlign: 'left',
                                                    fontSize: {
                                                        xs: '14px',
                                                        md: '16px',
                                                    },
                                                    ml: 3,
                                                    mr: 3,
                                                    lineHeight: 1.8,
                                                    color: '#5F5751',
                                                    maxWidth: '850px',
                                                    pb: isOpen ? 3 : 0,
                                                }}
                                            >
                                                {faq.answer}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Box>
                            );
                        })}
                    </Box>
                </Box>
            </Box>

            {/* ================= AS FEATURED IN & TRUSTED - SECTION 11 ================= */}

            <Box
                component="section"
                sx={{
                    width: '100%',
                    backgroundColor: '#f5efefc8',
                    py: { xs: 8, sm: 10, md: 12 },
                    px: { xs: 2, sm: 3, md: 5, lg: 8 },
                }}
            >
                <Box
                    sx={{
                        maxWidth: '1400px',
                        mx: 'auto',
                    }}
                >
                    {/* ================= HEADING ================= */}

                    <Box
                        sx={{
                            textAlign: 'center',
                            mb: { xs: 5, md: 7 },
                        }}
                    >
                        <Typography
                            sx={{
                                fontSize: {
                                    xs: '13px',
                                    md: '14px',
                                },
                                fontWeight: 600,
                                letterSpacing: '1.5px',
                                color: '#8C5A3C',
                                mb: 2,
                            }}
                        >
                            AS FEATURED IN & TRUSTED
                        </Typography>

                        <Typography
                            component="h2"
                            sx={{
                                fontFamily: 'Lora',
                                fontSize: {
                                    xs: '30px',
                                    sm: '36px',
                                    md: '42px',
                                },
                                lineHeight: 1.2,
                                fontWeight: 500,
                                color: '#2B2B2B',
                                mb: 2,
                            }}
                        >
                            Recognised for Safeguarding Living Family Stories
                        </Typography>
                    </Box>

                    {/* ================= FEATURED CARDS ================= */}

                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            gap: 3,
                            mb: { xs: 5, md: 7 },
                            flexWrap: 'wrap',
                        }}
                    >
                        {/* The Herald */}
                        <Box
                            sx={{
                                width: { xs: '100%', sm: '380px', md: '500px' },
                                backgroundColor: '#FFFFFF',
                                border: '1px solid #CFC2B6',
                                borderRadius: '15px',
                                p: { xs: 2.5, md: 3 },
                                textAlign: 'center',

                                transition:
                                    'transform 0.5s ease, background-color 0.5s ease',

                                '&:hover': {
                                    border: '1px solid #8C5A3C',
                                },
                            }}
                        >
                            <Typography
                                sx={{
                                    fontFamily: 'Lora',
                                    fontSize: { xs: '20px', md: '24px' },
                                    fontWeight: 600,
                                    color: '#2B2B2B',
                                    mb: 0.5,
                                }}
                            >
                                The Herald
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: { xs: '13px', md: '15px' },
                                    color: '#5F5751',
                                }}
                            >
                                Revolutionising family storytelling
                            </Typography>
                        </Box>

                        {/* The National */}
                        <Box
                            sx={{
                                width: { xs: '100%', sm: '380px', md: '500px' },
                                backgroundColor: '#FFFFFF',
                                border: '1px solid #CFC2B6',
                                borderRadius: '15px',
                                p: { xs: 2.5, md: 3 },
                                textAlign: 'center',

                                transition:
                                    'transform 0.5s ease, background-color 0.5s ease',

                                '&:hover': {
                                    border: '1px solid #8C5A3C',
                                },
                            }}
                        >
                            <Typography
                                sx={{
                                    fontFamily: 'Lora',
                                    fontSize: { xs: '20px', md: '24px' },
                                    fontWeight: 600,
                                    color: '#2B2B2B',
                                    mb: 0.5,
                                }}
                            >
                                The National
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: { xs: '13px', md: '15px' },
                                    color: '#5F5751',
                                }}
                            >
                                Capturing the voices of generations
                            </Typography>
                        </Box>
                    </Box>

                    {/* ================= TRUST CARDS ================= */}

                    <Stack
                        direction={{ xs: 'column', md: 'row' }}
                        spacing={3}
                        justifyContent="center"
                        alignItems="stretch"
                    >
                        {/* Card 1 */}
                        <Box
                            sx={{
                                width: { xs: '100%', md: '450px' },
                                p: 3,
                                border: '1px solid #CFC2B6',
                                borderRadius: '15px',
                                backgroundColor: '#FFFFFF',
                                '&:hover': {
                                    border: '1px solid #8C5A3C',
                                },
                                '&:hover .trust-icon': {
                                    transform: 'scale(1.1) skewX(-8deg)',
                                    backgroundColor: '#8C5A3C',
                                },
                                '&:hover .trust-icon svg': {
                                    color: '#FFFFFF',
                                }
                            }}
                        >
                            <Stack
                                direction="row"
                                spacing={2}
                                alignItems="flex-start"
                            >
                                {/* Icon */}
                                <Box
                                    className="trust-icon"
                                    sx={{
                                        width: '52px',
                                        height: '52px',
                                        flexShrink: 0,

                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        backgroundColor: '#f3eee9',
                                        borderRadius: '12px',

                                        transition: 'transform 0.4s ease',
                                    }}
                                >
                                    <LockOutlinedIcon
                                        sx={{
                                            fontSize: 28,
                                            color: '#a58069',
                                        }}
                                    />
                                </Box>

                                {/* Text */}
                                <Box>
                                    <Typography
                                        sx={{
                                            fontFamily: 'Lora',
                                            fontSize: { xs: '18px', md: '20px' },
                                            fontWeight: 600,
                                            color: '#2B2B2B',
                                            mb: 1,
                                        }}
                                    >
                                        Bank-Grade Encryption
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: { xs: '14px', md: '15px' },
                                            lineHeight: 1.7,
                                            color: '#5F5751',
                                        }}
                                    >
                                        AES-256 cloud encryption guarantees your family
                                        stories stay completely private.
                                    </Typography>
                                </Box>
                            </Stack>
                        </Box>


                        {/* Card 2 */}
                        <Box
                            sx={{
                                width: { xs: '100%', md: '450px' },
                                p: 3,
                                border: '1px solid #CFC2B6',
                                borderRadius: '15px',
                                backgroundColor: '#FFFFFF',
                                '&:hover': {
                                    border: '1px solid #8C5A3C',
                                },
                                '&:hover .trust-icon': {
                                    transform: 'scale(1.1) skewX(-8deg)',
                                    backgroundColor: '#8C5A3C',
                                },
                                '&:hover .trust-icon svg': {
                                    color: '#FFFFFF',
                                }
                            }}
                        >
                            <Stack
                                direction="row"
                                spacing={2}
                                alignItems="flex-start"
                            >
                                {/* Icon */}
                                <Box
                                    className="trust-icon"
                                    sx={{
                                        width: '52px',
                                        height: '52px',
                                        flexShrink: 0,

                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',

                                        backgroundColor: '#F2E9DE',
                                        borderRadius: '12px',

                                        transition: 'transform 0.4s ease',
                                    }}
                                >
                                    <ShieldOutlinedIcon
                                        sx={{
                                            fontSize: 28,
                                            color: '#8C5A3C',
                                        }}
                                    />
                                </Box>

                                {/* Text */}
                                <Box>
                                    <Typography
                                        sx={{
                                            fontFamily: 'Lora',
                                            fontSize: { xs: '18px', md: '20px' },
                                            fontWeight: 600,
                                            color: '#2B2B2B',
                                            mb: 1,
                                        }}
                                    >
                                        100% Family Data Ownership
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: { xs: '14px', md: '15px' },
                                            lineHeight: 1.7,
                                            color: '#5F5751',
                                        }}
                                    >
                                        You own all photos & audio. We never sell your
                                        data or show third-party ads.
                                    </Typography>
                                </Box>
                            </Stack>
                        </Box>


                        {/* Card 3 */}
                        <Box
                            sx={{
                                width: { xs: '100%', md: '450px' },
                                p: 3,
                                border: '1px solid #CFC2B6',
                                borderRadius: '15px',
                                backgroundColor: '#FFFFFF',
                                '&:hover': {
                                    border: '1px solid #8C5A3C',
                                },
                                '&:hover .trust-icon': {
                                    transform: 'scale(1.1) skewX(-8deg)',
                                    backgroundColor: '#8C5A3C',
                                },
                                '&:hover .trust-icon svg': {
                                    color: '#FFFFFF',
                                }
                            }}
                        >
                            <Stack
                                direction="row"
                                spacing={2}
                                alignItems="flex-start"
                            >
                                {/* Icon */}
                                <Box
                                    className="trust-icon"
                                    sx={{
                                        width: '52px',
                                        height: '52px',
                                        flexShrink: 0,

                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        backgroundColor: '#F2E9DE',
                                        borderRadius: '12px',

                                        transition: 'transform 0.4s ease',
                                    }}
                                >
                                    <StarOutlinedIcon
                                        sx={{
                                            fontSize: 28,
                                            color: '#8C5A3C',
                                        }}
                                    />
                                </Box>

                                {/* Text */}
                                <Box>
                                    <Typography
                                        sx={{
                                            fontFamily: 'Lora',
                                            fontSize: { xs: '18px', md: '20px' },
                                            fontWeight: 600,
                                            color: '#2B2B2B',
                                            mb: 1,
                                        }}
                                    >
                                        4.9 ★★★★★ Trust Rating
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: { xs: '14px', md: '15px' },
                                            lineHeight: 1.7,
                                            color: '#5F5751',
                                        }}
                                    >
                                        Over 10,000+ audio stories safely shared by
                                        families across generations.
                                    </Typography>
                                </Box>
                            </Stack>
                        </Box>
                    </Stack>
                </Box>
            </Box>
            {/* =================  REVIEWS SECTION 12 ================= */}
            <Box
                component="section"
                sx={{
                    width: '100%',
                    backgroundColor: '#f0e8e1',
                    py: { xs: 8, md: 12 },
                    overflow: 'hidden',
                }}
            >
                <Container maxWidth={false} >
                    {/* TRUSTPILOT REVIEW */}
                    <Stack sx={{ display: 'flex', alignItems: 'center' }}>
                        <Box
                            sx={{

                                width: { xs: '100%', sm: '520px', md: '800px' },
                                minHeight: { xs: '280px', md: '300px' },
                                p: { xs: 3, md: 5 },
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                alignItems: 'center',
                                textAlign: 'center',
                                backgroundColor: '#FFFFFF',
                                border: '1px solid #CFC2B6',
                                borderRadius: '25px',
                                boxShadow: '0 8px 25px rgba(42,36,32,0.06)',
                            }}
                        >
                            {/* STARS */}
                            <Typography
                                sx={{
                                    fontSize: { xs: '20px', md: '23px' },
                                    letterSpacing: '3px',
                                    color: '#00B67A',
                                    mb: 2,
                                }}
                            >
                                ★★★★★
                            </Typography>

                            {/* REVIEW */}
                            <Typography
                                sx={{
                                    maxWidth: '490px',
                                    fontSize: { xs: '20px', sm: '22px', md: '20px' },
                                    lineHeight: { xs: '30px', md: '36px' },
                                    fontWeight: 400,
                                    color: '#2A2521',
                                }}
                            >
                                “{reviews[activeReview].text}”
                            </Typography>

                            {/* REVIEWER */}
                            <Typography
                                sx={{
                                    mt: 3,
                                    fontSize: '14px',
                                    fontWeight: 500,
                                    color: '#5F5751',
                                }}
                            >
                                — {reviews[activeReview].name}
                            </Typography>

                            <Typography
                                sx={{
                                    mt: 1,
                                    fontSize: '13px',
                                    fontWeight: 500,
                                    color: '#5F5751',
                                }}
                            >
                                Reviewed on <span style={{ color: '#00B67A' }}>Trustpilot</span>
                            </Typography>
                        </Box>

                        <Typography
                            sx={{
                                mt: 5,
                                fontSize: '15px',
                                fontWeight: 500,
                                color: '#5F5751',
                            }}
                        >
                            Rated <span style={{ color: '#00B67A' }}>Excellent</span> on Trustpilot
                        </Typography>

                        {/* DASHED LINE */}
                        <Box
                            sx={{
                                width: '100%',
                                maxWidth: '900px',
                                borderTop: '3px dashed #a47f6f',
                                my: { xs: 7, md: 10 },
                            }}
                        />

                        {/* BEGIN TODAY */}
                        <Stack
                            textAlign="center"
                            spacing={{ xs: 2, md: 2.5 }}
                            sx={{
                                display: 'flex',
                                alignItems: 'center'
                            }}

                        >
                            <Typography
                                sx={{
                                    fontSize: { xs: '13px', md: '14px' },
                                    fontWeight: 500,
                                    letterSpacing: '0.08em',
                                    textTransform: 'uppercase',
                                    color: '#A15332',
                                }}
                            >
                                Begin Today
                            </Typography>

                            <Typography
                                sx={{
                                    fontFamily: 'Lora, serif',
                                    fontSize: { xs: '32px', sm: '40px', md: '52px' },
                                    lineHeight: { xs: '42px', sm: '50px', md: '62px' },
                                    fontWeight: 500,
                                    color: '#2A2521',
                                }}
                            >
                                Every family has stories worth telling.
                                <br />
                                <span style={{ color: '#A15332' }}>
                                    Every photo has a story. Every family has thousands.
                                </span>
                            </Typography>

                            <Typography
                                sx={{
                                    maxWidth: '420px',
                                    fontSize: { xs: '15px', md: '16px' },
                                    lineHeight: { xs: '25px', md: '30px' },
                                    color: '#5F5751',
                                }}
                            >
                                The best time to tell your family's stories is while
                                you're still making them.
                            </Typography>

                            <Button
                                sx={{
                                    px: 4,
                                    py: 1.5,
                                    borderRadius: '46px',
                                    textTransform: 'none',
                                    fontSize: '15px',
                                    fontWeight: 600,
                                    color: '#f8f5f3',
                                    backgroundColor: '#B57A58',
                                    transition: 'transform 0.3s ease',

                                    '&:hover': {
                                        transform: 'translateY(-3px)',
                                        backgroundColor: '#A86D4D',
                                    },
                                }}
                            >
                                Start Recording Your Family Stories
                            </Button>
                        </Stack>
                    </Stack>
                </Container>
            </Box >

            {/* ================= START SHARING MEMORIES TODAY - SECTION 13 ======================= */}
            <Box
                component="section"
                sx={{
                    width: '100%',
                    // backgroundColor: '#f7f0ed',
                    py: { xs: 9, sm: 11, md: 14 },
                    px: 2,
                }}
            >
                <Stack
                    textAlign="center"
                    spacing={{ xs: 2.5, md: 3 }}
                    sx={{
                        zIndex: 1,
                        maxWidth: '1200px',
                        mx: 'auto',
                        p: 5,
                        display: 'flex', alignItems: 'center',
                        borderRadius: '25px',
                        backgroundColor: '#1a1515'
                    }}
                >
                    {/* LABEL */}
                    <Typography
                        sx={{
                            fontSize: { xs: '12px', md: '14px' },
                            fontWeight: 500,
                            lineHeight: '20px',
                            letterSpacing: '5px',
                            textTransform: 'uppercase',
                            color: '#ecaa84',
                        }}
                    >
                        Start Sharing Memories Today
                    </Typography>

                    {/* HEADING */}
                    <Typography
                        sx={{
                            fontFamily: 'Lora, serif',
                            fontSize: { xs: '32px', sm: '42px', md: '48px' },
                            lineHeight: { xs: '42px', sm: '52px', md: '64px' },
                            fontWeight: 500,
                            color: '#F7F3EA',
                        }}
                    >
                        Ready to capture your family’s voice & stories?
                    </Typography>

                    {/* DESCRIPTION */}
                    <Typography
                        sx={{
                            maxWidth: '650px',
                            fontSize: { xs: '15px', md: '18px' },
                            lineHeight: { xs: '25px', md: '30px' },
                            fontWeight: 400,
                            color: '#F2E9DE',
                        }}
                    >
                        Join thousands of families sharing meaningful conversations,
                        family stories, and photos forever.
                    </Typography>

                    {/* BUTTONS */}

                    <Stack
                        direction={{
                            xs: 'column',
                            sm: 'row',
                        }}
                        spacing={2}
                        sx={{
                            alignItems: 'center',
                        }}
                    >

                        <Button
                            variant="contained"
                            sx={{
                                px: 4,
                                py: 1.5,
                                borderRadius: '46px',
                                textTransform: 'none',
                                fontSize: '15px',
                                fontWeight: 600,
                                color: '#f8f5f3',
                                backgroundColor: '#B57A58',
                                transition: 'transform 0.3s ease',

                                '&:hover': {
                                    transform: 'translateY(-3px)',
                                    backgroundColor: '#A86D4D',
                                },
                            }}
                        >
                            Download the SayAfter App
                        </Button>


                        <Button
                            variant="contained"
                            sx={{
                                px: 4,
                                py: 1.5,
                                borderRadius: '35px',
                                border: '1px solid #00000094',
                                textTransform: 'none',
                                fontSize: '16px',
                                fontWeight: 500,
                                color: 'black',
                                backgroundColor: '#f0f0f0',
                                boxShadow: 'none',
                                transition: 'transform 0.3s ease',

                                '&:hover': {
                                    transform: 'translateY(-3px)',
                                    backgroundColor: '#ffffff',
                                },
                            }}
                        >
                            Contact Support
                        </Button>

                    </Stack>

                    {/* EMAIL */}
                    <Typography
                        sx={{
                            pt: { xs: 1, md: 0 },
                            fontSize: { xs: '14px', md: '14px' },
                            color: '#F2E9DE',
                        }}
                    >
                        Have questions? Email us at{' '}
                        <Box
                            component="a"
                            href="mailto:support@sayafter.app"
                            sx={{
                                color: '#ecaa84',
                                letterSpacing: '1.5px',
                                transition: 'color 0.4s ease',
                                '&:hover': {
                                    color: '#FFFFFF',
                                    textDecoration: 'underline',
                                },
                            }}
                        >
                            support@sayafter.app
                        </Box>
                    </Typography>
                </Stack>
            </Box>

        </Container >
    );
}


export default Home;