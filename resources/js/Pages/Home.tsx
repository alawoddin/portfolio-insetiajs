import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Main from "@/components/Main";
import Skill from "@/components/Skill";
import Work from "@/components/Work";
import '../main.js'
import Animation from "./Animation";


export default function Home() {
    return (
        <div>

        <Animation />
          <Header />
          <Main />
          <Skill />
          <Work />
          <Contact />
          <Footer />
        </div>
    );
}