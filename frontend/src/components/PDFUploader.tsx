import { useState } from "react";
import api from "../services/api";

function PDFUploader() {

    const [file, setFile] = useState<File | null>(null);

async function uploadFile() {

    if (!file) {

        alert("Choose a PDF first");
        return;

    }

    try {

        const formData = new FormData();

        formData.append("file", file);

        const response = await api.post("/upload", formData);

        console.log(response.data);

        alert(response.data.message);

    }

    catch (error) {

        console.error(error);

        alert("Upload Failed. Check browser console.");

    }

}

    return (

        <div>

            <input
                type="file"
                accept=".pdf"
                onChange={(e) => {

                    if (e.target.files) {

                        setFile(e.target.files[0]);

                    }

                }}
            />

            <br /><br />

            <button onClick={uploadFile}>

                Upload PDF

            </button>

        </div>

    );

}

export default PDFUploader;