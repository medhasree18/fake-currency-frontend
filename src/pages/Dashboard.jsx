import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import Button from "../components/Button";

function Dashboard() {
  const [file, setFile] = useState(null);

  const uploadFile = async () => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await API.post("/currency/detect", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      alert("Result: " + res.data);
    } catch {
      alert("Upload failed");
    }
  };

  return (
    <div>
      <Navbar />
      <h2>Upload Currency Image</h2>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <Button text="Check" onClick={uploadFile} />
    </div>
  );
}

export default Dashboard;