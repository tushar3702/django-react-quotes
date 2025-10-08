import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Home() {
  const navigate = useNavigate(); 
  const [isLoggedIn, SetIsLoggedIn] = useState(false)
  const [randomQuote, setRandomQuote] = useState({text: '', author: ''})

  useEffect(()=> {
    const quoteOfTheDay = async () => {
        try {
            const res = await axios.get('http://127.0.0.1:8000/exam/api/get_random/')
            setRandomQuote({
                text: res.data.quote.text,
                author: res.data.quote.author
            })

            const link = 'http://127.0.0.1:8000/users/api/session/';
            const session = await axios.get(link, { withCredentials: true });
            console.log(session.data.logged_in);
            SetIsLoggedIn(session.data.logged_in)
        } catch (error) {
            console.log(error)
        }
    }
    quoteOfTheDay()
  }, [])
  return (
    <>
      <div className="container text-center mt-4">
      <img
        src="https://media.istockphoto.com/id/1248476626/vector/travelers-man-and-woman-with-backpack-standing-of-mountain-and-looking-sunrise-over-the-sea.jpg?s=612x612&w=0&k=20&c=OvgwI774Kh5mUjds0faJEFsm35NEr_b9DzCGWUC-8Ow="
        alt="Travel"
        style={{  width: "50%", objectFit: "cover", borderRadius: "10px" }}
      />

      <div className="mt-3">
      <h3 className="text-dark">{randomQuote.text}</h3>
      <p className="text-muted">—{randomQuote.author}</p>
      </div>
      
      <button
      className="btn btn-primary mt-3"
      onClick={() => navigate("/")} 
      >
      View Quotes
      </button>
      </div>
    </>
    );
  }    

  
export default Home;
