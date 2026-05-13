import { useState } from "react";
import { useTheme } from "./hooks/useTheme";
import { useProfile } from "./hooks/useProfile";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Achievements from "./components/Achievements";
import Testimonials from "./components/Testimonials";
import Interests from "./components/Interests";
import Footer from "./components/Footer";
import SaveBanner from "./components/SaveBanner";

export default function App() {
  const { dark, toggle } = useTheme();
  const { profile, update, updateNested, save, saved, reset } = useProfile();
  const [editMode, setEditMode] = useState(false);

  return (
    <div className="min-h-screen font-body">
      <Navbar
        dark={dark}
        toggle={toggle}
        editMode={editMode}
        onEdit={() => setEditMode((e) => !e)}
      />
      <Hero profile={profile} update={update} editMode={editMode} />
      <About profile={profile} update={update} updateNested={updateNested} editMode={editMode} />
      <Achievements profile={profile} updateNested={updateNested} editMode={editMode} />
      <Testimonials profile={profile} updateNested={updateNested} editMode={editMode} />
      <Interests profile={profile} update={update} editMode={editMode} />
      <Footer profile={profile} update={update} editMode={editMode} />
      <SaveBanner editMode={editMode} save={save} saved={saved} reset={reset} />
    </div>
  );
}
