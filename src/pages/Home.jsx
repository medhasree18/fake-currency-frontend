import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  return (
    <div>
      <Navbar />
      <h1>Welcome to Fake Currency Detector</h1>
      <p>Upload and detect fake currency easily.</p>
      <Footer />
    </div>
  );
}

export default Home;