import { useState } from "react";

function Form() {
    const [name, setName] = useState("");

    return (
        <div>
            <h3>Contact Form</h3>

            <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <p>Hello, {name}!</p>

            <button onClick={() => alert("Hello " + name)}>
                Submit
            </button>
        </div>
    );
}

export default Form;