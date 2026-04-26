import { useState } from "react";

function Form() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const validate = () => {
        let newErrors = {};

        if (!formData.name) newErrors.name = "Name is required";
        if (!formData.email) {
            newErrors.email = "Email is required";
        } else if (!formData.email.includes("@")) {
            newErrors.email = "Invalid email format";
        }

        if (!formData.password) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const validationErrors = validate();
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            setSuccess("Form submitted successfully!");
            setFormData({ name: "", email: "", password: "" });
        } else {
            setSuccess("");
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ width: "300px", margin: "auto" }}>

            <div>
                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={formData.name}
                    onChange={handleChange}
                />
                <p style={{ color: "red" }}>{errors.name}</p>
            </div>

            <div>
                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                />
                <p style={{ color: "red" }}>{errors.email}</p>
            </div>

            <div>
                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                />
                <p style={{ color: "red" }}>{errors.password}</p>
            </div>

            <button type="submit">Submit</button>

            {success && (
                <p style={{ color: "green" }}>{success}</p>
            )}

        </form>
    );
}

export default Form;
