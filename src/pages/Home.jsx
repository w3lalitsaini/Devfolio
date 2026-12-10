import React from "react";
import Landing from "../components/Landing";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <><Landing /><section className="home-details"><div><p className="eyebrow">A straightforward process</p><h2>From a blank page to a clear introduction.</h2></div><div className="detail-steps"><article><span>01</span><h3>Choose a starting point</h3><p>Pick one of the available layouts and make it yours.</p></article><article><span>02</span><h3>Add the work that matters</h3><p>Bring your experience, projects, and contact details together.</p></article><article><span>03</span><h3>Keep it and share it</h3><p>Save your draft to your account or download a PDF.</p></article></div><Link className="text-action" to="/templates">Browse the templates <span aria-hidden="true">↗</span></Link></section></>
  );
};

export default Home;
