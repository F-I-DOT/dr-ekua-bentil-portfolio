import { useState, useEffect } from "react";

const DEFAULT_PROFILE = {
  name: "Dr. Evelyn Ekua Bentil",
  title: "Director, Guidance Counseling & Career Development",
  university: "Accra Technical University",
  bio: "",
  philosophy: "",
  vision: "",
  achievements: [
    { id: 1, year: "", title: "", desc: "" },
    { id: 2, year: "", title: "", desc: "" },
    { id: 3, year: "", title: "", desc: "" },
  ],
  testimonials: [
    { id: 1, name: "", role: "", message: "" },
    { id: 2, name: "", role: "", message: "" },
  ],
  stats: [
    { id: 1, number: "", label: "Students Counseled" },
    { id: 2, number: "", label: "Years of Service" },
    { id: 3, number: "", label: "Careers Launched" },
    { id: 4, number: "", label: "Awards Received" },
  ],
  hobbies: "",
  email: "",
  linkedin: "",
};

export function useProfile() {
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem("evelyn_profile");
      if (saved) {
        const parsed = JSON.parse(saved);
        // Merge with defaults to handle new fields
        return { ...DEFAULT_PROFILE, ...parsed };
      }
    } catch (e) {}
    return DEFAULT_PROFILE;
  });

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    localStorage.setItem("evelyn_profile", JSON.stringify(profile));
  }, [profile]);

  const update = (key, value) => {
    setProfile((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const updateNested = (key, index, field, value) => {
    setProfile((prev) => {
      const arr = [...prev[key]];
      arr[index] = { ...arr[index], [field]: value };
      return { ...prev, [key]: arr };
    });
    setSaved(false);
  };

  const save = () => {
    localStorage.setItem("evelyn_profile", JSON.stringify(profile));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const reset = () => {
    if (window.confirm("Reset all data? This cannot be undone.")) {
      localStorage.removeItem("evelyn_profile");
      setProfile(DEFAULT_PROFILE);
    }
  };

  return { profile, update, updateNested, save, saved, reset };
}
