import { BrowserRouter, Routes, Route } from "react-router";
import Landing from "@/app/pages/Landing.tsx";
import TourList from "@/app/pages/TourList.tsx";
import SuwonTour from "@/app/pages/SuwonTour.tsx";
import GangneungTour from "@/app/pages/GangneungTour.tsx";
import ChuncheonTour from "@/app/pages/ChuncheonTour.tsx";
import JeongdongjinTour from "@/app/pages/JeongdongjinTour.tsx";
import JeonjuTour from "@/app/pages/JeonjuTour.tsx";
import GapyeongTour from "@/app/pages/GapyeongTour.tsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/tour" element={<TourList />} />
        <Route path="/tour/suwon" element={<SuwonTour />} />
        <Route path="/tour/gangneung" element={<GangneungTour />} />
        <Route path="/tour/chuncheon" element={<ChuncheonTour />} />
        <Route path="/tour/jeongdongjin" element={<JeongdongjinTour />} />
        <Route path="/tour/jeonju" element={<JeonjuTour />} />
        <Route path="/tour/gapyeong" element={<GapyeongTour />} />
      </Routes>
    </BrowserRouter>
  );
}
