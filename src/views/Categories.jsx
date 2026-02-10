import React from 'react'
import { useState, useEffect } from 'react';

const Categories = () => {

    const [formData, setFormData] = useState({
        title: "",
        slug: "",
        desc: "",
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [categories, setCategories] = useState([]);
    const [fetching, setFetching] = useState(false);
    




    // Fetch categories
    const fetchCategories = async () => {
        setFetching(true);
        try {
            const res = await fetch("http://localhost:3000/api/getcategory");
            const data = await res.json();
            if (res.ok) {
                setCategories(data); 
            } else {
                console.error(data.error || "Error fetching categories");
            }
        } catch (err) {
            console.error("Error: ", err.message);
        } finally {
            setFetching(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const res = await fetch("http://localhost:3000/api/addcategory", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();
            if (res.ok) {
                await fetchCategories(); // Refresh the list after adding new category
                setMessage("Category added successfully!");
                setFormData({ title: "", slug: "", desc: "" });
            } else {
                setMessage(data.error || "Something went wrong.");
            }
        } catch (err) {
            setMessage("Error: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    // Function to delete category
    const deleteCategory = async (id) => {
        if (!confirm("Are you sure you want to delete this category?")) return;

        try {
            const res = await fetch(`http://localhost:3000/api/deleteCata${id}`, {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id }),
            });

            const data = await res.json();

            if (res.ok) {
                alert("Category deleted successfully!");
                fetchCategories(); // Refresh the list after deletion
            } else {
                alert(data.error || "Failed to delete category.");
            }
        } catch (err) {
            alert("Error: " + err.message);
        }
    };

    return (
        <div>
            <div className="max-w-3xl mx-auto p-4 space-y-6">
                {/* Form */}
                <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
                    <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Add Category</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Title"
                            className="w-full px-3 py-2 border rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                            required
                        />
                        <input
                            type="text"
                            name="slug"
                            value={formData.slug}
                            onChange={handleChange}
                            placeholder="Slug"
                            className="w-full px-3 py-2 border rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                            required
                        />
                        <textarea
                            name="desc"
                            value={formData.desc}
                            onChange={handleChange}
                            placeholder="Description"
                            className="w-full px-3 py-2 border rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                            required
                        ></textarea>
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
                        >
                            {loading ? "Adding..." : "Add Category"}
                        </button>
                    </form>
                    {message && <p className="mt-3 text-sm text-gray-700 dark:text-gray-200">{message}</p>}
                </div>

                {/* Category List */}
                <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
                    <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Categories</h2>
                    {fetching ? (
                        <p className="text-gray-700 dark:text-gray-200">Loading...</p>
                    ) : categories.length === 0 ? (
                        <p className="text-gray-700 dark:text-gray-200">No categories found.</p>
                    ) : (
                        <ul className="space-y-3">
                            {categories.map((cat) => (
                                <li
                                    key={cat._id || cat.id}
                                    className="p-3 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700 flex justify-between items-start"
                                >
                                    <div>
                                        <h3 className="font-semibold text-gray-800 dark:text-gray-100">{cat.title}</h3>
                                        <p className="text-gray-600 dark:text-gray-300 text-sm">Slug: {cat.slug}</p>
                                        <p className="text-gray-700 dark:text-gray-200 text-sm">Desc: {cat.desc}</p>
                                    </div>
                                    <button
                                        onClick={() => deleteCategory(cat._id || cat.id)}
                                        className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 text-sm"
                                    >
                                        Delete
                                    </button>
                                </li>
                            ))}

                        </ul>
                    )}
                </div>
            </div>

        </div>
    )
}

export default Categories
