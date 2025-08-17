import "./App.css";
import Header from "./Header";
import Skills from "./Skills";

function App() {
  return (
    <div className="card">
      <div className="img">
        <img src="kheloufi.jpg" alt="kheloufi-picture" />
      </div>
      <Header />
      <p>
        Développeur d’applications web Front-end passionné, avec une solide
        formation en ingénierie informatique et une expérience dans la
        conception et le développement d’applications web et mobiles. Maîtrise
        des technologies front-end, des bases de données SQL et NoSQL, ainsi que
        des bonnes pratiques de codage. Capacité à travailler en équipe et à
        résoudre des problèmes complexe
      </p>
      <div className="skills">
        <Skills color="GREEN" text="HTML+CSS" emoji="😍" />
        <Skills color="red" text="REACT" emoji="😎" />
        <Skills color="yellow" text="TYPESCRIPT" emoji="💪" />
      </div>
    </div>
  );
}

export default App;
