import axios from "axios";
import { useEffect, useState } from "react";
import Card from "./components/Card";
import Buttons from "./components/Buttons";
const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);
  useEffect(() => {
    const getData = async () => {
      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=10`,
      );
      setUserData(response.data);
    };

    getData();
  }, [index]);

  let printUserData = (
    <h3 className="text-gray-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      Loading...
    </h3>
  );

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <div key={idx}>
          <Card elem={elem} />
        </div>
      );
    });
  }
  return (
    <div className="bg-black p-4 overflow-auto h-screen text-white">
      <div className="flex flex-wrap p-2 gap-4">{printUserData}</div>
      <Buttons index={index} setIndex={setIndex} setUserData ={setUserData}/>
    </div>
  );
};

export default App;
