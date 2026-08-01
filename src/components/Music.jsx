import React from "react";
import { Helmet } from "react-helmet-async";
import { FaPlay } from "react-icons/fa";
import styled from "styled-components";
import Title from "./Title";

export const Music = () => {
  return (
    <PageWrapper>
      <Helmet>
        <title>Guerrilla - Latest Psytrance Releases & Tracks</title>
        <meta
          name="description"
          content="Explore Guerrilla's latest psytrance releases, featuring powerful progressive beats and unique collaborations. Stream our music on Spotify, SoundCloud, and other platforms."
        />
        <meta name="keywords" content="Guerrilla music, psytrance releases, progressive psytrance, electronic dance music, Nutek Records releases" />
        <meta property="og:title" content="Guerrilla - Latest Psytrance Releases & Tracks" />
        <meta property="og:description" content="Explore Guerrilla's latest psytrance releases, featuring powerful progressive beats and unique collaborations." />
        <meta name="twitter:title" content="Guerrilla - Latest Psytrance Releases & Tracks" />
        <meta name="twitter:description" content="Explore Guerrilla's latest psytrance releases, featuring powerful progressive beats and unique collaborations." />
      </Helmet>
      <Title eyebrow="Discography">Releases</Title>
      <MusicGrid>
      <MusicCard>
          <Link
            href="https://ffm.to/nuep348"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-y15w8g8cveqqx39X-SpDhZA-t500x500.jpg"
                alt="Guerrilla, KTRINA & Geronimo - Jalwa"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Guerrilla, KTRINA & Geronimo - Jalwa</MusicTitle>
              <MusicDate>24 Jul 2026</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="Guerrilla, KTRINA & Geronimo - Jalwa"
              src="https://open.spotify.com/embed/track/3fxBw7lpWD0GKp47Cnj4TT?utm_source=generator"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>
      <MusicCard>
          <Link
            href="https://too.fm/7he-cr3w-vol1"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-k2jM8daAIrYwRizw-NJQWfQ-t500x500.jpg"
                alt="Guerrilla - Midnight Bazaar"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Guerrilla - Midnight Bazaar</MusicTitle>
              <MusicDate>26 Jun 2026</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="Guerrilla - Midnight Bazaar"
              src="https://open.spotify.com/embed/track/3bkSivrsibNBFIhQPd8hpS?utm_source=generator"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>
      <MusicCard>
          <Link
            href="https://soundcloud.com/guerrillatrance/super-set-2025"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-JC29gtnezIp4Lk5x-Pc0PPg-t500x500.png"
                alt="Guerrilla - Super Set 2025"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Guerrilla - Super Set 2025</MusicTitle>
              <MusicDate>09 Aug 2025</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
          <iframe
              width="100%"
              height="158"
              scrolling="no"
              frameBorder="no"
              allow="autoplay"
              title="It's a monster (Guerrilla Remix) - SoundCloud Player"
              src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/2150543730&color=%23ff5500&inverse=false&auto_play=false&show_user=true"
            />
          </PlayerWrapper>
        </MusicCard>
        <MusicCard>
          <Link
            href="https://www.nutekrecords.com/nutek/geronimo_and_guerrilla_-_create.php"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-Ie4vrm72Gc9UwTjS-1Y1trw-t500x500.png"
                alt="Create Ft. Geronimo"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Create Ft. Geronimo</MusicTitle>
              <MusicDate>21 Mar 2025</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="Create Ft. Geronimo"
              src="https://open.spotify.com/embed/track/2qGJceUMrhkNSj1yMlJaWy"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://soundcloud.com/guerrillatrance/its-a-monster-remix"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-9xRyQb314iB4OHCo-qASVgA-t500x500.png"
                alt="It's a monster"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Rising Dust - It's a monster (Guerrilla Remix)</MusicTitle>
              <MusicDate>19 Feb 2025</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe 
              width="100%" 
              height="158" 
              scrolling="no" 
              frameBorder="no" 
              allow="autoplay" 
              title="It's a monster (Guerrilla Remix) - SoundCloud Player"
              src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/2037953716&color=%23ff5500&inverse=false&auto_play=false&show_user=true"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://nutekrecords.com/nutek/supernova.php"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-FaEo7Xt2HKuBsjwm-l7c08A-t500x500.png"
                alt="Supernova"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Supernova</MusicTitle>
              <MusicDate>24 May 2024</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="Supernova"
              src="https://open.spotify.com/embed/track/3LZQl9DJCcpX3uTcec8dGX"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://distrokid.com/hyperfollow/guerrilla/wellerman"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-7naTQBWzte5ooDfk-Liz9WA-t500x500.png"
                alt="Wellerman remix"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Wellerman</MusicTitle>
              <MusicDate>31 Mar 2024</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="Wellerman"
              src="https://open.spotify.com/embed/track/5kEGGVhaqGQ3O6PpgkKchP"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://www.nutekrecords.com/nutek/guerrilla_-_time_goddess.php"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-v1GV21tlAONvlIRV-5k8KCQ-t500x500.jpg"
                alt="time-goddess"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Time Goddess</MusicTitle>
              <MusicDate>23 Feb 2024</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="Time Goddess"
              src="https://open.spotify.com/embed/track/0d2aUo7MsGM7IxwNM8TyQE"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://nutekrecords.com/nutek/guerrilla_and_gk_music_-_kryptonite.php"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-JxOpMRrO8U9Y6NPM-8cTukw-t500x500.jpg"
                alt="kryptonite-feat-gkmusic"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Kryptonite (Feat. GK Music)</MusicTitle>
              <MusicDate>27 Oct 2023</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="Kryptonite (Feat. GK Music)"
              src="https://open.spotify.com/embed/track/2zHVGorDUDoDibuRep1ikc"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://nutekrecords.com/nutek/king_of_the_north_-_guerrilla_rmx.php"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://nutekrecords.com/releases/NUEP262_xb.jpg"
                alt="king-of-the-north-guerrilla-remix"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>P.R.O.G & AIRESIS - King of the north (Guerrilla Remix)</MusicTitle>
              <MusicDate>3 Feb 2023</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="King of the north (Guerrilla Remix)"
              src="https://open.spotify.com/embed/track/3OH8XcAYNtCJaQjzOTrzga"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://nutekrecords.com/nutek/guerrilla_-_boom_-_p.r.o.g._remix.php"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-wNbzQxQfb1l4SWb2-Hd410Q-t500x500.jpg"
                alt="guerrilla-boom-prog-remix"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Boom (P.R.O.G Remix)</MusicTitle>
              <MusicDate>6 Jan 2023</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="Boom (P.R.O.G Remix)"
              src="https://open.spotify.com/embed/track/1GGW1VVrplWyphWbNlL9gi"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://nutekrecords.com/nutek/la_vida.php"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-IEuYESzEzaM5Itth-7IwwyA-t500x500.jpg"
                alt="la_vida"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>La Vida</MusicTitle>
              <MusicDate>16 Sep 2022</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="La Vida"
              src="https://open.spotify.com/embed/track/5ASZkRalVQrOhsKJ4N6YYc"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://nutekrecords.com/nutek/anarchy.php"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-pQ9p9q2zLi3mxkyQ-aLzFSA-t500x500.jpg"
                alt="anarchy"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Anarchy EP</MusicTitle>
              <MusicDate>2 Feb 2022</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="Anarchy EP"
              src="https://open.spotify.com/embed/album/38o0KoGicmTC8Emg1dDyac?utm_source=generator"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://nutekrecords.com/nutek/genetics.php"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-c8mJLHnrWATRqGKf-nBjiFw-t500x500.jpg"
                alt="genetics-album"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Genetics - Album</MusicTitle>
              <MusicDate>02 July 2021</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="Genetics Album"
              src="https://open.spotify.com/embed/album/7nDu2Gbic4w1SJK9xQuNkO?utm_source=generator"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://distrokid.com/hyperfollow/guerrilla/prophecy"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-HjjCimXzSPNCbQBj-B1YYSw-t500x500.jpg"
                alt="prophecy"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Prophecy</MusicTitle>
              <MusicDate>12 Oct 2020</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="Prophecy"
              src="https://open.spotify.com/embed/track/2JKeuzEejAoXyWUpewmmRt"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://nutekrecords.com/nutek/guerrilla_-_boom.php"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-IkSy7D1qCs4Ee33o-NpGR0g-t500x500.jpg"
                alt="boom"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Boom</MusicTitle>
              <MusicDate>12 Oct 2020</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="Boom"
              src="https://open.spotify.com/embed/track/5jqgeFJJkCE5oG1rYQynK3"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://www.nutekrecords.com/nutek/bliss_-_the_mutation_challenge.php"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-UuiRQ5USIqrqc1zc-g9jJlQ-t500x500.jpg"
                alt="my-lsd"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>BLiSS - My LSD Song (Guerrilla Remix)</MusicTitle>
              <MusicDate>21 Sep 2020</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="My-LSD-Song"
              src="https://open.spotify.com/embed/track/3OiojVDHQMqrOtj7qboyx1"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://www.nutekrecords.com/nutek/painkiller_-_flam_n_co_(guerilla_remix).php"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-vIoE4ZYzEHBz8uDF-Ut96tw-t500x500.jpg"
                alt="flamenco"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Painkiller - Flam & co (Guerrilla Remix)</MusicTitle>
              <MusicDate>06 Jul 2020</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="Flamenco"
              src="https://open.spotify.com/embed/track/0rPxlj3WjQ75GWmPPJPsat"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://nutekrecords.com/nutek/guerrilla_-_into_the_future.php"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-GENRSZWb8GTdhOKs-WMSQiQ-t500x500.jpg"
                alt="into-the-future"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Into The Future</MusicTitle>
              <MusicDate>30 Mar 2020</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="Into-The-Future"
              src="https://open.spotify.com/embed/track/5lmNgxhqAtWzMAmrwTPbQV"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://nutekrecords.com/nutek/azax_-_azax_remixed.php"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-S37qoyXeBZ7Ptrl7-gwn1eA-t500x500.jpg"
                alt="azax-remix"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Azax - The Beast (Guerrilla Remix)</MusicTitle>
              <MusicDate>17 Feb 2020</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="The-Beast"
              src="https://open.spotify.com/embed/track/7g3uiRJVaemWMd2Fuqo8RD"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://distrokid.com/hyperfollow/guerrilla/stardust-feat-formation"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-000640539271-no70cz-t500x500.jpg"
                alt="stardust"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Stardust (Ft. Formation)</MusicTitle>
              <MusicDate>20 Nov 2019</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="Stardust"
              src="https://open.spotify.com/embed/track/2Dcjox08TAnNzGMEt9fi2H"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://www.nutekrecords.com/nutek/guerrilla_-_te_quiero.php"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-000598321364-ttxhs2-t500x500.jpg"
                alt="te-queiro"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Te Queiro</MusicTitle>
              <MusicDate>16 Sep 2019</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="Te-Quiero"
              src="https://open.spotify.com/embed/track/0cTj0KQp3sEAArXRHJl87u"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://www.nutekrecords.com/nutek/guerrilla_-_te_quiero.php"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-000598323872-xmn244-t500x500.jpg"
                alt="cosmic-connection"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Cosmic Connection</MusicTitle>
              <MusicDate>16 Sep 2019</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="Cosmic-Connection"
              src="https://open.spotify.com/embed/track/7qvXilE0A1PdiQCakfhvns"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://nutekrecords.com/nutek/guerrilla_-_desert_flow.php"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-000552802752-4xgiol-t500x500.jpg"
                alt="desert-flow"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Desert Flow</MusicTitle>
              <MusicDate>01 July 2019</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="Desert-Flow"
              src="https://open.spotify.com/embed/track/3C4MG07Dr5ZZZPynZE0Lip"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://nutekrecords.com/nutek/guerrilla_-_desert_flow.php"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-000553126104-ia496l-t500x500.jpg"
                alt="jinni"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Jinni</MusicTitle>
              <MusicDate>01 July 2019</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="Jinni"
              src="https://open.spotify.com/embed/track/21UP9l4mav2rRLPUYEpKeL"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://nutekrecords.com/asia/guerrilla_-_fata_morgana.php"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-000531093432-wlsbjr-t500x500.jpg"
                alt="fata-morgana"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Fata Morgana</MusicTitle>
              <MusicDate>27 May 2019</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="Fata-Morgana"
              src="https://open.spotify.com/embed/track/5MgDmV8XC5NXESEaQTKhz7"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>

        <MusicCard>
          <Link
            href="https://distrokid.com/hyperfollow/guerrilla/f7kg"
            target="_blank"
            rel="noreferrer"
          >
            <ImageContainer>
              <CoverImage
                src="https://i1.sndcdn.com/artworks-000465873012-ls67bs-t500x500.jpg"
                alt="attactica"
              />
              <PlayOverlay>
                <PlayIcon>
                  <FaPlay color="white" size={24} />
                </PlayIcon>
              </PlayOverlay>
            </ImageContainer>
            <MusicInfo>
              <MusicTitle>Attactica</MusicTitle>
              <MusicDate>01 Jan 2019</MusicDate>
            </MusicInfo>
          </Link>
          <PlayerWrapper>
            <iframe
              title="Attactica"
              src="https://open.spotify.com/embed/track/7JDGSWrmkvCDZcopOHuZvK"
              width="100%"
              height="158"
              frameBorder="0"
              allowtransparency="true"
              allow="encrypted-media"
            />
          </PlayerWrapper>
        </MusicCard>
      </MusicGrid>
    </PageWrapper>
  );
};

const PageWrapper = styled.div`
  padding-top: 96px;
  min-height: 100vh;
  width: 100%;
  overflow-x: hidden;
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding-top: 80px;
  }
`;

const MusicGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
  gap: 2rem;
  padding: 1.5rem 2rem 3rem;
  max-width: 1280px;
  width: 100%;
  margin: 0 auto;
  justify-content: center;
  box-sizing: border-box;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
    padding: 1rem 1rem 2rem;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    max-width: 420px;
    padding: 1rem 0.75rem 2rem;
    gap: 1.25rem;
  }
`;

const MusicCard = styled.div`
  position: relative;
  background:
    linear-gradient(180deg, rgba(20, 18, 50, 0.85), rgba(13, 12, 34, 0.92));
  border: 1px solid var(--border);
  border-radius: 4px;
  overflow: hidden;
  transition: transform 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease;
  display: flex;
  flex-direction: column;
  padding: 1rem;
  gap: 1rem;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.45);

  /* Tribal corner glyphs */
  &::before, &::after {
    content: "+";
    position: absolute;
    top: 0.4rem;
    color: var(--saffron);
    font-family: var(--font-display);
    font-size: 0.85rem;
    opacity: 0.6;
    pointer-events: none;
  }
  &::before { left: 0.55rem; }
  &::after  { right: 0.55rem; }

  &:hover {
    transform: translateY(-6px);
    border-color: var(--border-hot);
    box-shadow: 0 22px 50px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(167, 139, 250, 0.25) inset;
  }
`;

const Link = styled.a`
  text-decoration: none;
  color: var(--bone);
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 0.85rem;
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  border-radius: 2px;
  overflow: hidden;
  background: transparent;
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
  filter: saturate(0.92) contrast(1.04);

  ${ImageContainer}:hover & {
    transform: scale(1.05);
    filter: saturate(1.1) contrast(1.08);
  }
`;

const MusicInfo = styled.div`
  color: var(--bone);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.25rem;
`;

const MusicTitle = styled.div`
  font-family: var(--font-display);
  font-size: clamp(0.85rem, 2.5vw, 0.95rem);
  font-weight: 600;
  letter-spacing: 0.05em;
  color: var(--bone);
  text-align: center;
  width: 100%;
  word-break: break-word;
`;

const MusicDate = styled.div`
  font-family: var(--font-accent);
  font-style: italic;
  font-size: 0.85rem;
  color: var(--sand-muted);
  text-align: center;
`;

const PlayerWrapper = styled.div`
  background: rgba(10, 9, 28, 0.55);
  border: 1px solid var(--border);
  border-radius: 2px;
  overflow: hidden;
  width: 100%;

  iframe {
    display: block;
    width: 100%;
    margin: 0;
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
  width: 58px;
  height: 58px;
  background: rgba(167, 139, 250, 0.22);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(5px);
  border: 1px solid rgba(167, 139, 250, 0.6);
  transform: scale(0.8);
  transition: transform 0.35s ease, background 0.3s ease;
  box-shadow: 0 0 28px rgba(167, 139, 250, 0.4);

  ${ImageContainer}:hover & {
    transform: scale(1);
    background: rgba(167, 139, 250, 0.32);
  }

  svg { opacity: 0.95; }
`;

export default Music;