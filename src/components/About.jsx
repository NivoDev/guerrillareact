import React from "react";
import styled, { keyframes } from "styled-components";
import "../styles/bio.css";
import Card from "./Card";
import Logo from "../Navbar/Logo";
import { Helmet } from "react-helmet-async";
import { FaPlay } from "react-icons/fa";
import { useLocation } from 'react-router-dom';

export const About = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <PageWrapper>
      <Helmet>
        <title>Guerrilla - Music</title>
        <meta
          name="description"
          content="Guerrilla is an emerging duo formed by Niv Rozanowich and Tomer Segev."
        />
      </Helmet>
      {!isHomePage && (
        <LogoPlacer>
          <Logo />
        </LogoPlacer>
      )}
      <Main>
        <Card />

        <SectionDivider aria-hidden="true">
          <svg viewBox="0 0 320 16" xmlns="http://www.w3.org/2000/svg">
            <line x1="6" y1="8" x2="140" y2="8" stroke="currentColor" strokeWidth="1" opacity="0.7" />
            <line x1="180" y1="8" x2="314" y2="8" stroke="currentColor" strokeWidth="1" opacity="0.7" />
            <path d="M148 8 L160 1 L172 8 L160 15 Z" fill="currentColor" />
            <circle cx="6" cy="8" r="2" fill="currentColor" />
            <circle cx="314" cy="8" r="2" fill="currentColor" />
          </svg>
        </SectionDivider>

        <VideoSection>
          <SectionHeading>Our Latest Set</SectionHeading>
          <VideoFrame>
            <iframe
              title="Psychedelic Radio Show 41 - Guerrilla"
              src="https://www.youtube.com/embed/I-eIYn-MEYo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </VideoFrame>
          <SongName>Psychedelic Radio Show 41 - Guerrilla</SongName>
        </VideoSection>

        <SectionDivider aria-hidden="true">
          <svg viewBox="0 0 320 16" xmlns="http://www.w3.org/2000/svg">
            <line x1="6" y1="8" x2="140" y2="8" stroke="currentColor" strokeWidth="1" opacity="0.7" />
            <line x1="180" y1="8" x2="314" y2="8" stroke="currentColor" strokeWidth="1" opacity="0.7" />
            <path d="M148 8 L160 1 L172 8 L160 15 Z" fill="currentColor" />
            <circle cx="6" cy="8" r="2" fill="currentColor" />
            <circle cx="314" cy="8" r="2" fill="currentColor" />
          </svg>
        </SectionDivider>

        <Wrapper>
          <Song>
            <CornerOrnament aria-hidden="true">+</CornerOrnament>
            <CornerOrnament $right aria-hidden="true">+</CornerOrnament>
            <SectionHeading>Our Latest Release</SectionHeading>
            <Link
              href="https://distrokid.com/hyperfollow/guerrilla/universal-code"
              target="_blank"
              rel="noreferrer"
            >
              <ImageContainer>
                <CoverImage
                  src="https://i1.sndcdn.com/artworks-qQrz6jeOjJlOPA8K-m5tVbw-t1080x1080.jpg"
                  alt="Guerrilla - Universal Code"
                />
                <ComingSoonBadge>
                  <PulseDot aria-hidden="true" />
                  Coming Soon
                </ComingSoonBadge>
                <PlayOverlay>
                  <PlayIcon>
                    <FaPlay color="var(--bone)" size={22} />
                  </PlayIcon>
                </PlayOverlay>
              </ImageContainer>
              <Meta>
                <SongName>Guerrilla - Universal Code</SongName>
                <DateLine>Out 1 Jan 2027</DateLine>
                <PreSave>Pre-save now →</PreSave>
              </Meta>
            </Link>
          </Song>
        </Wrapper>

      </Main>
    </PageWrapper>
  );
};

const PageWrapper = styled.div`
  padding-top: 96px;
  min-height: 100vh;
  width: 100%;
  overflow-x: hidden;

  @media (max-width: 768px) {
    padding-top: 80px;
  }
`;

const LogoPlacer = styled.div`
  display: flex;
  justify-content: center;
  padding-top: 20px;
`;

const Main = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  width: min(100%, 960px);
  margin: 0 auto;
  padding: 0 1.5rem 2rem;
  box-sizing: border-box;

  @media (max-width: 480px) {
    padding: 0 1rem 1.5rem;
  }

  @media (min-width: 1200px) {
    width: min(100%, 1040px);
    padding: 0 2rem 2rem;
  }
`;

const SectionDivider = styled.div`
  width: min(480px, 90%);
  max-width: 100%;
  margin: 1rem auto 1.25rem;
  color: var(--saffron);
  opacity: 0.85;
  filter: drop-shadow(0 0 10px rgba(167, 139, 250, 0.35));

  svg { display: block; width: 100%; height: auto; }
`;

const Wrapper = styled.div`
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  align-self: center;
  display: flex;
  flex-direction: column;
  position: relative;
  align-items: stretch;
  animation: fadeInUp 1s ease forwards;

  @media (min-width: 768px) {
    max-width: 560px;
  }

  @media (min-width: 1024px) {
    max-width: 640px;
  }
`;

const Song = styled.div`
  position: relative;
  background:
    linear-gradient(180deg, rgba(20, 18, 50, 0.85), rgba(13, 12, 34, 0.92));
  border: 1px solid var(--border);
  border-radius: 4px;
  overflow: hidden;
  transition: border-color 0.35s ease, transform 0.35s ease, box-shadow 0.35s ease;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  box-shadow: var(--shadow-warm);

  @media (max-width: 480px) {
    padding: 1rem;
    gap: 0.85rem;
  }

  @media (min-width: 1024px) {
    padding: 1.5rem;
    gap: 1.25rem;
  }

  @media (hover: hover) {
    &:hover {
      transform: translateY(-4px);
      border-color: var(--border-hot);
      box-shadow: 0 24px 48px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(167, 139, 250, 0.25) inset;
    }
  }
`;

const VideoSection = styled.section`
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 1.25rem;
  box-sizing: border-box;
  background: linear-gradient(180deg, rgba(20, 18, 50, 0.85), rgba(13, 12, 34, 0.92));
  border: 1px solid var(--border);
  border-radius: 4px;
  box-shadow: var(--shadow-warm);

  @media (max-width: 480px) {
    padding: 1rem;
  }
`;

const SectionHeading = styled.h2`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin: 0.25rem 0 0.5rem;
  font-family: var(--font-display);
  font-size: clamp(0.95rem, 4vw, 2rem);
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #ffffff;
  text-align: center;
  line-height: 1.2;
  white-space: nowrap;
  text-shadow: 0 0 18px rgba(167, 139, 250, 0.55), 0 2px 6px rgba(0, 0, 0, 0.6);

  &::before,
  &::after {
    content: "";
    flex: 0 1 56px;
    height: 2px;
    background: var(--saffron);
    box-shadow: 0 0 10px rgba(167, 139, 250, 0.7);
  }

  @media (max-width: 480px) {
    gap: 0.5rem;
    letter-spacing: 0.08em;

    &::before,
    &::after {
      flex-basis: 20px;
    }
  }
`;

const VideoFrame = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border: 1px solid rgba(167, 139, 250, 0.18);
  border-radius: 2px;
  overflow: hidden;

  iframe {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
  }
`;

const CornerOrnament = styled.span`
  position: absolute;
  top: 0.5rem;
  ${({ $right }) => $right ? 'right: 0.6rem;' : 'left: 0.6rem;'}
  color: var(--saffron);
  font-family: var(--font-display);
  font-size: 0.85rem;
  opacity: 0.7;
  pointer-events: none;
`;

const Link = styled.a`
  text-decoration: none;
  color: var(--bone);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.85rem;
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  border-radius: 2px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(167, 139, 250, 0.18);
`;

const CoverImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
  transition: transform 0.5s ease, filter 0.5s ease;
  filter: saturate(0.95) contrast(1.05);

  ${ImageContainer}:hover & {
    transform: scale(1.05);
    filter: saturate(1.1) contrast(1.08);
  }
`;

const PlayOverlay = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  background: radial-gradient(circle at 50% 50%, rgba(10, 9, 28, 0.4), rgba(10, 9, 28, 0.05) 70%);
  transition: opacity 0.35s ease;
  z-index: 2;

  ${ImageContainer}:hover & {
    opacity: 1;
  }
`;

const PlayIcon = styled.div`
  width: 60px;
  height: 60px;
  background: rgba(167, 139, 250, 0.22);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(5px);
  border: 1px solid rgba(167, 139, 250, 0.65);
  transform: scale(0.8);
  transition: transform 0.35s ease, background 0.3s ease;
  box-shadow: 0 0 32px rgba(167, 139, 250, 0.45);

  ${ImageContainer}:hover & {
    transform: scale(1);
    background: rgba(167, 139, 250, 0.32);
  }
`;

const Meta = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
`;

const SongName = styled.h2`
  font-family: var(--font-display);
  color: var(--bone);
  font-size: clamp(0.95rem, 3.5vw, 1.05rem);
  font-weight: 600;
  letter-spacing: 0.06em;
  text-align: center;
  margin: 0;
  width: 100%;
  word-break: break-word;
`;

const DateLine = styled.p`
  font-family: var(--font-accent);
  font-style: italic;
  font-size: 0.9rem;
  color: var(--sand-muted);
  margin: 0;
`;

const pulse = keyframes`
  0%   { box-shadow: 0 0 0 0 rgba(167, 139, 250, 0.75); }
  70%  { box-shadow: 0 0 0 9px rgba(167, 139, 250, 0); }
  100% { box-shadow: 0 0 0 0 rgba(167, 139, 250, 0); }
`;

const shimmer = keyframes`
  0%   { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

const ComingSoonBadge = styled.span`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  white-space: nowrap;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.85rem 1.6rem;
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: 0.26em;
  text-transform: uppercase;
  color: #ffffff;
  background:
    linear-gradient(110deg, transparent 30%, rgba(255, 255, 255, 0.18) 50%, transparent 70%),
    rgba(10, 9, 28, 0.72);
  background-size: 200% 100%, 100% 100%;
  animation: ${shimmer} 3.5s linear infinite;
  border: 1px solid rgba(167, 139, 250, 0.6);
  border-radius: 999px;
  backdrop-filter: blur(6px);
  box-shadow: 0 0 18px rgba(167, 139, 250, 0.35);
  pointer-events: none;
  transition: opacity 0.35s ease;

  ${ImageContainer}:hover & {
    opacity: 0;
  }

  @media (max-width: 480px) {
    gap: 0.6rem;
    font-size: 0.82rem;
    letter-spacing: 0.2em;
    padding: 0.6rem 1.1rem;
  }
`;

const PulseDot = styled.span`
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--saffron);
  animation: ${pulse} 1.8s ease-out infinite;
`;

const PreSave = styled.span`
  display: inline-block;
  margin-top: 0.6rem;
  font-family: var(--font-display);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--saffron);
  transition: color 0.3s ease, letter-spacing 0.3s ease;

  ${Link}:hover & {
    color: #ffffff;
    letter-spacing: 0.3em;
  }
`;

// Spotify player goes back in once Universal Code is out (1 Jan 2027).
// eslint-disable-next-line no-unused-vars
const PlayerWrapper = styled.div`
  background: rgba(10, 9, 28, 0.55);
  border: 1px solid var(--border);
  border-radius: 2px;
  overflow: hidden;
  margin-top: auto;

  iframe {
    display: block;
    margin: 0;
  }
`;

