import React from "react";
import SecondsCounter from "./SecondsCounter.jsx";

function Home() {
  return (
    <div className="container mt-5">
      <SecondsCounter alertTime={10} startFrom={0} />
    </div>
  );
}

export default Home;
