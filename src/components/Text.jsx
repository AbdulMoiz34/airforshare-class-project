import { Button, Input, Layout, Menu, Drawer, Space, message } from "antd";
import {
    FileTextOutlined,
    MenuOutlined,
    SendOutlined,
    DownloadOutlined,
} from "@ant-design/icons";
import { useEffect, useState } from "react";
import { db, onSnapshot, updateDoc, doc } from "../config/firebase";

const { Header, Content } = Layout;
const { TextArea } = Input;

const Text = () => {
    const ID = "BXDQyTVq716tdiqUSapQ";
    const docRef = doc(db, "text", ID);
    const [isDrawerVisible, setIsDrawerVisible] = useState(false);
    const [value, setVal] = useState("")

    const saveHandler = async () => {
        await updateDoc(docRef, {
            value
        });
        message.success("text added")

        console.log("text added.")
    }

    const clearText = async () => {
        await updateDoc(docRef, {
            value: ""
        });
        setVal("")
        message.success("text deleted")
    }


    useEffect(() => {
        const unsubscribe = onSnapshot(docRef, (querySnapshot) => {
            console.log()
            setVal(querySnapshot.data().value)
        });

    }, [])


    return (
        <Content className="flex justify-center items-start py-8 md:py-16 px-4">
            <div className="bg-white shadow-xl rounded-xl w-full max-w-lg md:max-w-4xl flex flex-col md:flex-row overflow-hidden border border-gray-100 transition-shadow hover:shadow-2xl">
              

                {/* Main Content Area */}
                <div className="flex-1 p-6 md:p-10">
                    <div className="flex items-center gap-3 mb-6 border-b pb-4">
                        <MenuOutlined className="text-2xl text-indigo-500" />
                        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">
                            Share Text
                        </h2>
                    </div>
                    <TextArea
                        value={value}
                        onChange={(e) => setVal(e.target.value)}
                        placeholder="Type or paste text to share..."
                        autoSize={{ minRows: 6, maxRows: 12 }}
                        className="border-gray-200 focus:border-indigo-400 hover:border-indigo-300 transition-colors focus:shadow-md focus:!shadow-indigo-100 rounded-lg text-lg text-gray-800 p-4 mb-6 resize-none"
                    />
                    <div className="flex justify-end gap-4">
                        <Button
                            onClick={clearText}
                            type="default"
                            size="large"
                            className="border-gray-300 text-gray-600 font-semibold rounded-lg px-8 transition-all hover:!border-indigo-400 hover:!text-indigo-600"
                        >
                            Clear
                        </Button>
                        <Button
                            onClick={saveHandler}
                            type="primary"
                            size="large"
                            icon={<SendOutlined />}
                            className="bg-indigo-600 border-indigo-600 font-semibold rounded-lg px-8 flex items-center justify-center transition-all hover:!bg-indigo-700 hover:!border-indigo-700"
                        >
                            Share
                        </Button>
                    </div>
                </div>
            </div>
        </Content>
    );
};

export default Text;