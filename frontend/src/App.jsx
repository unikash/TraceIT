import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Homepage from "./pages/Homepage";
import ContactUs from "./pages/ContactUs";
import AboutUs from "./pages/AboutUs";
import Navbar from "./pages/components/Navbar";
import Register from "./pages/Register";
import FormData from "./pages/FormData";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import NHomepage from "./pages/NHomepage";
import FeaturesSection from "./pages/Features";
import EvidenceExplorer from "./pages/EvidenceExplorer";
import MetaDataAnalyzer from "./pages/MetaDataAnalyzer.JSX";
import HashIntegrityChecker from "./pages/HashIntegrityChecker";
import TimelineReconstruction from "./pages/TimelineReconstruction";
import CaseBasedScenarios from "./pages/CaseBasedScenarios";
import ChainOfCustody from "./pages/ChainofCustody";


const App = () => {
  return (
    <Router>
      <Toaster />
      <Navbar  />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/ContactUs" element={<ContactUs />} />
        <Route path="/AboutUs" element={<AboutUs />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/FormData" element={<FormData />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Dashboard" element={<Dashboard/>} />
        <Route path="/Homepage" element={<NHomepage/>}/>
        <Route path="/Features" element={<FeaturesSection/>}/>
        <Route path="/CaseBasedScenarios" element={<CaseBasedScenarios/>}/>
        <Route path="/EvidenceExplorer" element={<EvidenceExplorer/>}/>
        <Route path="/MetaDataAnalyzer" element={<MetaDataAnalyzer/>}/>
        <Route path="/HashIntegrityChecker" element={<HashIntegrityChecker/>}/>
        <Route path="/TimelineReconstruction" element={<TimelineReconstruction/>}/>
        <Route path="/ChainofCustody" element={<ChainOfCustody/>}/>

        
        </Routes>
    </Router>
  );
};

export default App;

