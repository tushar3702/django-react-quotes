import axios from "axios";
import { useEffect, useState } from "react";
import { useParams,useNavigate } from "react-router-dom";

function UpdateQuote() {
  const { id } = useParams();
  const [formData, setFormData] = useState({ text: "", author: "" });
  const navigate = useNavigate()
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  
  useEffect(() => {
    const getQuote = async () => {
      try {
         const URL = `http://127.0.0.1:8000/exam/api/get_qoute/${id}/`;
        const res = await axios.get(URL);
       
        setFormData({
          text: res.data.lists[0].text,
          author: res.data.lists[0].author || ""
        });
      } catch (error) {
        console.error("Error fetching quote:", error);
        setError(error)
      }
    };
    getQuote();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const URL = `http://127.0.0.1:8000/exam/api/update_qoute/${id}/`;
      const res = await axios.put(URL, formData)
      setMessage(res.data.message)
      alert(res.data.message || "Quote Updated !")
      navigate('/')
    } catch (error) {
      setError(error)
    }
  };

  return (
    <div className="container mt-5">
    <div className="d-flex justify-content-center">
      <div className="card shadow-sm p-4 w-100" style={{ maxWidth: "60%" }}>
        <h3 className="card-title text-center mb-4">Update Quote</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="text" className="form-label">Quote Text</label>
            <input
              type="text"
              id="text"
              name="text"
              value={formData.text}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter quote"
              autoComplete="off"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="author" className="form-label">Author</label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              className="form-control"
              autoComplete="off"
              placeholder="Author name"
            />
          </div>

          <button type="submit" className="btn btn-info w-100">Update</button>
        </form>
      </div>
    </div>
    </div>
  );
}

export default UpdateQuote;
