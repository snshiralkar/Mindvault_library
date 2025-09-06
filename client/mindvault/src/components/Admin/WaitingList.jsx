import { useEffect, useState } from "react";
import Layout from "./Layout";
import axios from "axios";

const WaitingList = () => {
  const [list, setList] = useState([]);
  useEffect(() => {
    handleFetch();
  }, []);

  const handleFetch = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/waitingStudent"
      );
      setList(response.data);
    } catch (error) {
      console.error("Failed to fetch waiting list", error);
    }
  };
  return (
    <div>
      <Layout>
        <div className="p-3">
          <table className="w-full">
            <thead className="bg-yellow-500 ">
              <tr className="text-left">
                <th className="p-2">S/No.</th>
                <th>Branch</th>
                <th>Fullname</th>
                <th>Email</th>
                <th>Contact No</th>
                <th>Date of Joining</th>
                <th>
                  <button onClick={handleFetch} className="bg-blue-500 ">
                    Fetch
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {list.map((item, index) => (
                <tr key={index} className="text-slate-500 font-semibold">
                  <td className="p-2">{index + 1}</td>
                  <td>{item.branch}</td>
                  <td>{item.fullname}</td>
                  <td>{item.email}</td>
                  <td>{item.contact}</td>
                  <td>{new Date(item.doj).toLocaleDateString("en-GB")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Layout>
    </div>
  );
};

export default WaitingList;
