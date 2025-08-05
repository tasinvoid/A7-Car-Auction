import "./App.css";
import Auction from "./Components/Auction/Auction";
import Banner from "./Components/Banner/Banner";
import Footer from "./Components/Footer/Footer";
import Navbar from "./Components/Navbar/Navbar";

function App() {
  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      <Auction></Auction>
      <Footer></Footer>
    </>
  );
}

export default App;
