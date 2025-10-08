import { useState } from "react";
import { Button, Upload, message, Card, Typography, Space } from "antd";
import {
    UploadOutlined,
    FileOutlined,
    DeleteOutlined,
    DownloadOutlined,
    CloudUploadOutlined,
} from "@ant-design/icons";

const { Dragger } = Upload;
const { Text } = Typography;

const File = () => {
    const [file, setFile] = useState(null);

    const props = {
        beforeUpload: (file) => {
            setFile(file); // only one file at a time
            return false; // prevent auto upload
        },
        onRemove: () => {
            setFile(null);
            message.info("File removed");
        },
        file,
    };

    const handleUpload = async () => {
        const imgUrl = await uploadFileOnCloudinary(file);
        console.log(imgUrl)

        message.loading({ content: "Uploading...", key: "upload" });
        // upload logic will go here (Firebase storage etc.)
        setTimeout(() => {
            message.success({ content: "File shared successfully!", key: "upload" });
        }, 1500);
    };

    const handleClear = () => {
        setFile(null);
        message.success("Cleared file list");
    };

    const handleDownload = () => {
        message.info("Download link coming soon...");
    };

    const uploadFileOnCloudinary = async (file) => {
        const formData = new FormData();
        formData.append("upload_preset", 141424243);
        formData.append("file", file);

        try {

            const res = await fetch("https://api.cloudinary.com/v1_1/moiz34/image/upload", {
                body: formData,

                method: "POST"
            });
            const data = await res.json();

            return data.secure_url;
        } catch (err) {
            console.log(err)
        }
    }

    return (
        <div className="flex w-full justify-center items-start py-10 px-4">
            <Card
                className="w-full max-w-3xl shadow-xl rounded-2xl border border-gray-100 hover:shadow-2xl transition-all"
                bodyStyle={{ padding: "2rem" }}
            >
                <div className="flex items-center gap-3 mb-8 border-b pb-4">
                    <CloudUploadOutlined className="text-2xl text-indigo-500" />
                    <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">
                        Share File
                    </h2>
                </div>

                {/* File Upload Area */}
                <Dragger {...props} className="p-4 rounded-xl border-indigo-100 hover:border-indigo-300 transition-colors">
                    <p className="ant-upload-drag-icon">
                        <UploadOutlined className="text-indigo-500 text-3xl" />
                    </p>
                    <p className="ant-upload-text text-lg text-gray-700">
                        Click or drag file to upload
                    </p>
                    <p className="ant-upload-hint text-gray-500">
                        Supports any file type (PDF, DOCX, Images, ZIP, etc.)
                    </p>
                </Dragger>

                <div className="mt-6 bg-gray-50 border border-gray-200 rounded-xl p-4 flex items-center justify-between">
                    <Space>
                        <FileOutlined className="text-indigo-500 text-xl" />
                        <Text className="text-gray-800 text-base font-medium">
                            {file?.name}
                        </Text>
                    </Space>
                    <Text type="secondary" className="text-sm">
                        {(file?.size / 1024 / 1024).toFixed(2)} MB
                    </Text>
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-4 mt-8">
                    <Button
                        onClick={handleClear}
                        icon={<DeleteOutlined />}
                        size="large"
                        className="border-gray-300 text-gray-600 font-semibold rounded-lg px-8 hover:!border-indigo-400 hover:!text-indigo-600"
                    >
                        Clear
                    </Button>
                    <Button
                        onClick={handleDownload}
                        icon={<DownloadOutlined />}
                        size="large"
                        className="border-gray-300 text-gray-600 font-semibold rounded-lg px-8 hover:!border-indigo-400 hover:!text-indigo-600"
                    >
                        Download
                    </Button>
                    <Button
                        onClick={handleUpload}
                        type="primary"
                        icon={<UploadOutlined />}
                        size="large"
                        className="bg-indigo-600 border-indigo-600 font-semibold rounded-lg px-8 hover:!bg-indigo-700 hover:!border-indigo-700"
                    >
                        Share
                    </Button>
                </div>
            </Card>
        </div>
    );
};

export default File;
