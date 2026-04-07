import React, { useEffect, useState, useMemo, useContext } from "react";
import { FaBolt, FaPlug, FaLightbulb, FaBatteryHalf, FaWaveSquare, FaBalanceScale } from "react-icons/fa";
import LiveChart from "../blocks/LiveChart";
import { DContext } from "../../context/Datacontext";
import { Loading } from "../blocks/Loading";


const CHART_CONFIG = [
  { index: 0, label: "F1 (415nm)", color: "#3b82f6" },
  { index: 1, label: "F2 (445nm)", color: "#22c55e" },
  { index: 2, label: "F3 (480nm)", color: "#f97316" },
  { index: 3, label: "F4 (515nm)", color: "#a855f7" },
  { index: 4, label: "F5 (555nm)", color: "#ef4444" },
  { index: 5, label: "F6 (590nm)", color: "#ec4899" },
  { index: 6, label: "F7 (630nm)", color: "#eab308" },
  { index: 7, label: "F8 (680nm)", color: "#6366f1" },
  { index: 8, label: "Clear", color: "#14b8a6" },
  { index: 9, label: "NIR", color: "#6b7280" },
];

const CONTROLS = {
  show: true,
  download: true,
  zoomin: true,
  zoomout: true,
  pan: true,
  reset: true,
  zoomEnabled: true,
};

function Home() {
  const { BeURL } = useContext(DContext)
  const [feeds, setFeeds] = useState([]);
  const [latest, setLatest] = useState(null)
  const [predication, setPredication] = useState(null)

  console.log("feeds", feeds)

  const url = process.env.REACT_APP_ThinkSpeak_URL;

  //Fetch Logic
  useEffect(() => {
    if (!url) return;

    let interval;

    const fetchData = async () => {
      try {
        const res = await fetch(url);
        const json = await res.json();

        if (!json?.feeds?.length) return;

        setFeeds(json.feeds);
        setLatest(json.feeds.at(-1))

      } catch (error) {
        console.error("Fetch Error:", error);
      }
    };

    fetchData();
    interval = setInterval(fetchData, 500);

    return () => clearInterval(interval);
  }, [url]);



  // Transform Data (Memoized)
  // const chartData = useMemo(() => {
  //   if (!feeds.length) return [];

  //   const xAxis = feeds.map((f) =>
  //     new Date(f.created_at).getTime()
  //   );

  //   return CHART_CONFIG.map(({ key, label, color }) => {
  //     const yAxis = feeds.map((f) => {
  //       const val = f[key];
  //       return val !== null && val !== undefined ? Number(val) : null;
  //     });

  //     return {
  //       "x-axis": xAxis,
  //       "y-axis": yAxis,
  //       color,
  //       seriesName: label,
  //     };
  //   });
  // }, [feeds]);


  // Transform Data (Memoized)
  const chartData = useMemo(() => {
    if (!feeds.length) return [];

    // 1. Create a shared X-Axis (timestamps)
    const xAxis = feeds.map((f) => new Date(f.created_at).getTime());

    // 2. Map through your config to create a series for each field
    return CHART_CONFIG.map(({ key, label, color }, index) => ({
      "x-axis": xAxis,
      "y-axis": feeds.map((f) => {
        // Split the "10,20,50" string into an array
        const values = f.field1 ? f.field1.split(",") : [];
        // Extract the value based on the index (0 for field1, 1 for field2, etc.)
        return Number(values[index]) || 0;
      }),
      color,
      seriesName: label,
    }));
  }, [feeds]);



  useEffect(() => {
    fetch(`${BeURL}/feed-values`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ feeds })
    })
      .then(res => res.json())
      .then(data => {
        setPredication(data)
        console.log("data", data)
      })
      .catch(err => {

        console.log("Error in feeds", err)
      })
  }, [feeds, BeURL])


  const separatedValues = latest?.field1
    ? latest.field1.split(",").map(val => val.trim())
    : [];

  const EvCondtion = latest?.field2

  const metrics = [
    { label: "F1 (415nm)", value: separatedValues?.[0], unit: "", color: "bg-blue-500", icon: FaBolt },
    { label: "F2 (445nm)", value: separatedValues?.[1], unit: "", color: "bg-green-500", icon: FaPlug },
    { label: "F3 (480nm)", value: separatedValues?.[2], unit: "", color: "bg-orange-500", icon: FaLightbulb },
    { label: "F4 (515nm)", value: separatedValues?.[3], unit: "", color: "bg-purple-500", icon: FaBatteryHalf },
    { label: "F5 (555nm)", value: separatedValues?.[4], unit: "", color: "bg-red-500", icon: FaWaveSquare },
    { label: "F6 (590nm)", value: separatedValues?.[5], unit: "", color: "bg-pink-500", icon: FaBalanceScale },
    { label: "F7 (630nm)", value: separatedValues?.[6], unit: "", color: "bg-yellow-500", icon: FaBalanceScale },
    { label: "F8 (680nm)", value: separatedValues?.[7], unit: "", color: "bg-indigo-500", icon: FaBalanceScale },
    { label: "Clear", value: separatedValues?.[8], unit: "", color: "bg-teal-500", icon: FaBalanceScale },
    { label: "NIR", value: separatedValues?.[9], unit: "", color: "bg-gray-500", icon: FaBalanceScale },
  ];

  // Loading State
  if (!chartData.length) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-white p-6 grid justify-center  w-full mx-auto">
      {/* Wind Direction Card */}
      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg mb-8">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            PCOD Monitoring
          </h2>
          <p className="text-gray-600">
            Real-time monitoring dashboard
          </p>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* ✅ Metrics Table */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              Metrics
            </h3>

            <div className="overflow-x-auto border rounded-xl">
              <table className="min-w-full text-sm text-left">
                <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                  <tr>
                    <th className="px-4 py-3">Parameter</th>
                    <th className="px-4 py-3">Value</th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  {metrics.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-4 py-3 flex items-center gap-2">
                        <span><item.icon /></span>
                        {item.label}
                      </td>

                      <td className="px-4 py-3 font-semibold">
                        {item.value || "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ✅ Prediction Table */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              Prediction (ML Data)
            </h3>

            <div className="overflow-x-auto border rounded-xl">
              <table className="min-w-full text-sm text-left">
                <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                  <tr>
                    <th className="px-4 py-3">Parameter</th>
                    <th className="px-4 py-3">Value</th>
                  </tr>
                </thead>

                <tbody className="divide-y">

                  <tr>
                    <td className="px-4 py-3">LH</td>
                    <td className="px-4 py-3">{predication?.prediction?.LH || "-"}</td>
                  </tr>

                  <tr>
                    <td className="px-4 py-3">FSH</td>
                    <td className="px-4 py-3">{predication?.prediction?.FSH || "-"}</td>
                  </tr>

                  <tr>
                    <td className="px-4 py-3">AMH</td>
                    <td className="px-4 py-3">{predication?.prediction?.AMH || "-"}</td>
                  </tr>

                  <tr>
                    <td className="px-4 py-3">Testosterone</td>
                    <td className="px-4 py-3">{predication?.prediction?.Testosterone || "-"}</td>
                  </tr>

                  <tr>
                    <td className="px-4 py-3">DHEAS</td>
                    <td className="px-4 py-3">{predication?.prediction?.DHEAS || "-"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-4 p-4 bg-gray-50 rounded-lg border">
              <p>PCOD Status: {predication?.status || "-"}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">System Analytics</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {chartData.map((chart, index) => (
            <div key={index} className="transform hover:-translate-y-1 transition-all duration-300">
              <LiveChart
                data={[chart]}
                title={chart.seriesName}
                controls={CONTROLS}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;