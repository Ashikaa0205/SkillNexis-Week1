import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Button from "./components/Button";
import Form from "./components/Form";

function App() {
    return (
        <div>
            <Header />

            <h2>Welcome to React!</h2>

            <Card title="HTML" description="Learning HTML basics" />
<Card title="CSS" description="Learning CSS styling" />
<Card/>


<Button />
<Form />
            <Footer />
        </div>
    );
}

export default App;