import { Button } from "antd";
import {
    FileTextOutlined,
    MenuOutlined,
    SendOutlined,
    DownloadOutlined,
} from "@ant-design/icons";


const Sidebar = ({ fileType, textType }) => {
    return (
        < div className="md:w-20 flex items-center justify-center p-4 md:p-0 border-b md:border-b-0 md:border-r border-gray-100" >
            <div className="flex flex-row md:flex-col gap-4">
                <div onClick={textType} className="cursor-pointer p-2 rounded-lg bg-indigo-100 border border-indigo-200 text-indigo-600 transition-all shadow-md">
                    <FileTextOutlined className="text-xl md:text-3xl" />
                </div>

                <div onClick={fileType} className="cursor-pointer p-2 rounded-lg bg-indigo-100 border border-indigo-200 text-indigo-600 transition-all shadow-md">
                    <DownloadOutlined className="text-xl md:text-3xl" />
                </div>
                
            </div>
        </div >
    )
}

export default Sidebar;
