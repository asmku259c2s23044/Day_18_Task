import { Route, Routes } from "react-router-dom";

import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Technical from "./components/TechnicalContainer";
import Communication from "./components/Presentation1";
import ApptitudeContainer from "./components/ApptitudeContainer";

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Technical" element={<Technical />} />
        <Route path="/Communication" element={<Communication />} />
        <Route path="/Apptitude" element={<ApptitudeContainer />} />
      </Routes>
    </>
  );
};
export default App;
