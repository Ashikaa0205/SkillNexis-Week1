import { useState } from "react";
import "./App.css";
import blogPosts from "./data";

function App() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const filteredPosts = blogPosts.filter((post) => {
        const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = category === "All" || post.category === category;

        return matchesSearch && matchesCategory;
    });

    return (
        <div>
            <header>
                <h1>My Blog</h1>
                <p>Welcome to my blog website!</p>
            </header>

            <main>
                <h2>Latest Blog Posts</h2>

                <input
                    type="text"
                    placeholder="Search blog posts..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="All">All Categories</option>
                    <option value="HTML">HTML</option>
                    <option value="CSS">CSS</option>
                    <option value="React">React</option>
                </select>

                {filteredPosts.length > 0 ? (
                    filteredPosts.map((post) => (
                        <div key={post.id}>
                            <h3>{post.title}</h3>
                            <p>Category: {post.category}</p>
                            <p>{post.description}</p>
                            <button>Read More</button>
                        </div>
                    ))
                ) : (
                    <p>No blog posts found!</p>
                )}
            </main>

            <footer>
                <p>© 2026 My Blog</p>
            </footer>
        </div>
    );
}

export default App;