import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function ViewQuotes() {
  const [quotes, setQuotes] = useState([]);
  const [message, setMessage] = useState("")

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/exam/api/get_qoutes/");
        console.log(response.data.lists);
        setQuotes(response.data.lists);
      } catch (error) {
        console.error("Error fetching quotes:", error);
      }
    };
    fetchData();
  }, []);

  const handleDelete = async(id) => {
    if (window.confirm("Are you sure you want to delete this quote?")) {
      try {
        const res = await axios.delete(`http://127.0.0.1:8000/exam/api/delete_qoute/${id}/`)
        setMessage(res.data.message)
        setQuotes((prev) => prev.filter(q=> q.id !== id))
      } catch (error) {
        setError(error)
      }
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
      <h3 className="mb-4">View Quotes</h3>
      <div className="row">
        {quotes.map((elem) => (
          <div key={elem.id} className="col-md-6 col-lg-4 mb-4">
            <div className="card shadow-sm h-100 card-hover">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">Quote ID: {elem.id}</h5>
                <p className="card-text">"{elem.text}"</p>
                <p className="card-text"><strong>Author:</strong> {elem.author || "Unknown"}</p>
                <p className="card-text text-muted"><small>Created at: {elem.created_at}</small></p>

                <div className="mt-auto d-flex justify-content-between">
                  <Link to={`viewqoute/${elem.id}`} className="btn btn-sm btn-primary">View</Link>
                  <Link to={`qouteupdate/${elem.id}`} className="btn btn-sm btn-warning">Update</Link>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(elem.id)}>Delete</button>
                </div>
              </div>
            </div>
          </div>
        ))}
        {quotes.length === 0 && <p>No quotes available.</p>}
      </div>
    </div>
  );
}

export default ViewQuotes;
