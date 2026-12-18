import MainLayout from "./components/MainLayout";
import Home from "./components/Home";
import About from "./components/About";
import Work from "./components/Work";
import Contact from "./components/Contact";

const App = () => {
  return (
    <MainLayout>
      <Home />
      <About />
      <Work />
      <Contact />
    </MainLayout>
  );
};

export default App;
