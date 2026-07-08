import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
import MainBox from "./Components/MainBox";
import { useState } from "react";

function App() {
  const [toggle, settoggle] = useState(true);
  return (
    <>
     <>
  <Navbar toggle={toggle} settoggle={settoggle} />

  <Sidebar toggle={toggle} />
  <MainBox toggle={toggle} />
</>
    </>
  );
}

export default App;