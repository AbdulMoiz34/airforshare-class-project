import { Layout } from "antd";

import Text from "./components/Text";
import File from "./components/File";
import { useState } from "react";
import Sidebar from "./components/Sidebar";

const App = () => {
  const [type, setType] = useState("text");


  const fileType = () => setType("file")
  const textType = () => setType("text")



  return (
    <div className="flex mt-24 bg-gray-50 font-sans">
      <Sidebar fileType={fileType} textType={textType} />
      {type == "text" ? <Text /> : <File />}
    </div>
  );
};

export default App;