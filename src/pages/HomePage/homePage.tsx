import videoBg from "../../assets/VideoBackground.mp4";
import Logo from "../../assets/LogoElementsBW.png";
import LogoLight from "../../assets/LogoElements.png";
import DashboardFooter from "../../components/Footer";
import "./HomePage.css"

const HomePage = () => {
  return (
    <main className="main">
      {/* Background */}
      <video className="backgroundVideo" src={videoBg} autoPlay loop muted playsInline/>
      <div className="overlay" />

      {/* Main content */}
      <section className="content">
        <picture className="logo">
          <source media="(max-width: 600px)" srcSet={LogoLight} />
          <img src={Logo} alt="Photography Elements" />
        </picture>
        <h1 style={{ fontSize: "140px" }}>ELEM<br />ENTS</h1>
        <div style={{ height: "20px" }}></div>
        <h1 style={{ fontSize: "60px", fontWeight: 500 }}> PORTFOLIO // GUIDE</h1>
        <div style={{ height: "20px" }}></div>
        <p>MATTHEW TAYLOR</p>
      </section>

      {/* Footer */}
      <DashboardFooter />
    </main>
  );
};

export default HomePage;