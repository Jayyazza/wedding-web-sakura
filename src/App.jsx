import { useState } from "react";
import { AnimatePresence } from "framer-motion";

import Cover from "./components/Cover";
import Hero from "./components/Hero";
import Couple from "./components/Couple";
import Countdown from "./components/Countdown";
import LoveStory from "./components/LoveStory";
import Event from "./components/Event";
import Gallery from "./components/Gallery";
import RSVP from "./components/RSVP";
import Wishes from "./components/Wishes";
import Gift from "./components/Gift";
import MusicPlayer from "./components/MusicPlayer";

function App() {

  const [opened, setOpened] = useState(false);

  return (
    <>

      <AnimatePresence mode="wait">
        {!opened && (
          <Cover
            key="cover"
            onOpen={() => setOpened(true)}
          />
        )}
      </AnimatePresence>

      {opened && (
        <>
          <Hero />
          <Couple />
          <Countdown />
          <LoveStory />
          <Event />
          <Gallery />
          <RSVP />
          <Wishes />
          <Gift />
        </>
      )}

      <MusicPlayer opened={opened} />
    </>
  );
}

export default App;