import { useEffect, useState } from "react";
import { getJokes } from "../api/jokes";
import axios from "axios";

const Jokes = () => {
  const [jokes, setJokes] = useState([]);

  const getAllJokes = async () => {
    try {
      const response = await axios.get("/api/jokes");
      if (response) {
        console.log("WOW", response);
        setJokes(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllJokes();
  }, []);
  return (
    <>
      <div className="flex space-x-5 justify-center">
        <h1>Chai and Full Stack App</h1>
        <p>Jokes: {jokes.length}</p>
      </div>

      <div className="space-y-5 mt-5 flex flex-col justify-center items-center ">
        {jokes.map((joke, index) => (
          <div key={index.id} className="bg-amber-100 w-fit p-5 rounded-2xl">
            <p>{joke.setup}</p>
            <h3 className="self-start flex">{joke.punchline}</h3>
          </div>
        ))}
      </div>
    </>
  );
};

export default Jokes;
