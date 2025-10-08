import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function ViewQuote() {
  const { id } = useParams(); 
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuote = async () => {
      try {
        const response = await axios.get(`http://127.0.0.1:8000/exam/api/get_qoute/${id}/`);
        setQuote(response.data.lists[0]); 
        setLoading(false);
      } catch (error) {
        console.error("Error fetching quote:", error);
        setLoading(false);
      }
    };

    fetchQuote();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (!quote) return <p>Quote not found!</p>;

  return (
    <div className="container mt-5">
      <div className="card shadow-sm p-4" style={{ maxWidth: "600px", margin: "0 auto" }}>
        <h4 className="card-title mb-3">Quote ID: {quote.id}</h4>
        <p className="card-text text-warning fs-3">"{quote.text}"</p>
        <p className="card-text text-primary"><strong>Author:</strong> {quote.author || "Unknown"}</p>
        <p className="text-muted text-success"><small>Created at: {quote.created_at}</small></p>
        <Link type="button" className="btn btn-success" to={'/'}>Back</Link>
      </div>
    </div>
  );
}

export default ViewQuote;
