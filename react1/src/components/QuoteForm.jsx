import axios from "axios";
import { useState } from "react";

function QuoteForm() {
  const [formData, setFormData] = useState({ text: "", author: "" });
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const URL = "http://127.0.0.1:8000/exam/api/save_qoute/";
      const res = await axios.post(URL, formData);
      setFormData({ text: "", author: "" });
      setMessage(res.data.message)
    } catch (error) {
      setError(error)
    }
  };

  return (
    <div className="container mt-5">

    {message && 
        <div className="alert alert-success alert-dismissible fade show" role="alert">
          <strong>{message}</strong>
          <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    }
    <div className="d-flex justify-content-center">
      <div className="card shadow-sm p-4 w-100" style={{ maxWidth: "60%" }}>
        <h3 className="card-title text-center mb-4">Add a Quote</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="text" className="form-label">
              Quote Text
            </label>
            <input
              type="text"
              id="text"
              name="text"
              value={formData.text}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter quote"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="author" className="form-label">
              Author
            </label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              className="form-control"
              placeholder="Author name"
            />
          </div>

          <button type="submit" className="btn btn-success w-100">
            Submit
          </button>
        </form>
      </div>
    </div>
    </div>
  );
}

export default QuoteForm;
