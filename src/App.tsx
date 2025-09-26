import { About } from './components/About';
import { Contact } from './components/Contact';
import { Hero } from './components/Hero';
import { Layout } from './components/Layout';
import { Projects } from './components/Projects';

function App() {
    return (
        <Layout>
            <Hero />
            <About />
            <Projects />
            <Contact />
        </Layout>
    );
}

export default App;