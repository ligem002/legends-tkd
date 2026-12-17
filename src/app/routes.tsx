import { Route, Routes } from "react-router-dom";
import PublicLayout from "../components/layout/PublicLayout";
import Home from "../pages/public/Home";
import About from "../pages/public/About";
import Instructors from "../pages/public/Instructors";
import Timetable from "../pages/public/Timetable";
import Contact from "../pages/public/Contact";
import News from "../pages/public/News";
import Enquire from "../pages/public/Enquire";
import { Privacy, Safeguarding, PhotoConsent } from "../pages/public/Legal";
import NotFound from "../pages/public/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="instructors" element={<Instructors />} />
        <Route path="timetable" element={<Timetable />} />
        <Route path="contact" element={<Contact />} />
        <Route path="news" element={<News />} />
        <Route path="enquire" element={<Enquire />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="safeguarding" element={<Safeguarding />} />
        <Route path="photo-consent" element={<PhotoConsent />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}