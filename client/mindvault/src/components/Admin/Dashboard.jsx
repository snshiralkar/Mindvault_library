import Layout from "./Layout";

const Dashboard = () => {
  return (
    <div>
      <Layout>
        <div className="flex flex-wrap gap-5 mt-10 ml-5 ">
          <div className=" w-55 h-25 p-4 rounded-lg  bg-gradient-to-r from-indigo-500 to-purple-600 flex gap-3 items-center">
            <div className="w-15 h-15 bg-white rounded-full flex justify-center items-center">
              <i className="ri-group-line text-2xl font-semibold"></i>
            </div>
            <div className="text-white">
              <h1 className="text-lg font-semibold">Old Students</h1>
              <p className="text-center font-semibold">205</p>
            </div>
          </div>
          <div className="bg-red-300 w-55 h-25 p-4 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500   flex gap-3 items-center">
            <div className="w-15 h-15 bg-white rounded-full flex justify-center items-center">
              <i className="ri-graduation-cap-fill text-2xl font-semibold"></i>
            </div>
            <div className="text-white">
              <h1 className="text-lg font-semibold">New Students</h1>
              <p className="text-center font-semibold">205</p>
            </div>
          </div>
          <div className="bg-red-300 w-55 h-25 p-4 rounded-lg bg-gradient-to-br from-pink-500 to-yellow-500  flex gap-3 items-center">
            <div className="w-15 h-15 bg-white rounded-full flex justify-center items-center">
              <i className="ri-timer-line text-2xl font-semibold"></i>
            </div>
            <div className="text-white">
              <h1 className="text-lg font-semibold">Waiting List</h1>
              <p className="text-center font-semibold">45</p>
            </div>
          </div>
          <div className="bg-red-300 w-55 h-25 p-4 rounded-lg bg-gradient-to-r from-green-500 to-red-500  flex gap-3 items-center">
            <div className="w-15 h-15 bg-white rounded-full flex justify-center items-center">
              <i className="ri-money-rupee-circle-line text-2xl font-semibold"></i>
            </div>
            <div className="text-white">
              <h1 className="text-lg font-semibold">Payments</h1>
              <p className="text-center font-semibold">504</p>
            </div>
          </div>
          <div className="bg-red-300 w-55 h-25 p-4 rounded-lg bg-gradient-to-br from-pink-500 to-yellow-500  flex gap-3 items-center">
            <div className="w-15 h-15 bg-white rounded-full flex justify-center items-center">
              <i className="ri-sofa-fill text-2xl font-semibold"></i>
            </div>
            <div className="text-white">
              <h1 className="text-lg font-semibold">Reserve Seats</h1>
              <p className="text-center font-semibold">498</p>
            </div>
          </div>
        </div>
      </Layout>
    </div>
  );
};

export default Dashboard;
