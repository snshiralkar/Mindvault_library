import React from "react";
import Layout from "./Layout";

const Payments = () => {
  return (
    <div>
      <Layout>
        <div className="p-3">
          <table className="w-full">
            <thead className="bg-amber-500 ">
              <tr className="text-left">
                <th className="p-2">S/No.</th>
                <th>Fullname.</th>
                <th>Email</th>
                <th>Contact No.</th>
                <th>Stream</th>
                <th>Gender</th>
                <th>Branch</th>
              </tr>
            </thead>
            <tbody>
              <tr className="text-slate-500 font-semibold">
                <td className="p-2">1</td>
                <td>Ram shiralkar</td>
                <td>rns@gmail.com</td>
                <td>6549871235</td>
                <td>Agriculture</td>
                <td>Male</td>
                <td>Katraj</td>
              </tr>
              <tr className="text-slate-500 font-semibold">
                <td className="p-2 ">1</td>
                <td>Ram shiralkar</td>
                <td>rns@gmail.com</td>
                <td>6549871235</td>
                <td>Agriculture</td>
                <td>Male</td>
                <td>Katraj</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Layout>
    </div>
  );
};

export default Payments;
