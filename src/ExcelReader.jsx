// import { useState } from "react";
// import * as XLSX from "xlsx";

// export default function ExcelReader() {
//   const [jsonData, setJsonData] = useState([]);

//   const handleFileUpload = (e) => {
//     const file = e.target.files[0];
//     const reader = new FileReader();

//     reader.onload = (evt) => {
//       const bstr = evt.target.result;
//       const wb = XLSX.read(bstr, { type: "binary" });

//       // Get first sheet
//       const wsname = wb.SheetNames[0];
//       const ws = wb.Sheets[wsname];

//       // Convert to JSON
//       const data = XLSX.utils.sheet_to_json(ws);
//       setJsonData(data);

//       // Save JSON to localStorage (for use in PDF file)
//       localStorage.setItem("excelData", JSON.stringify(data));
//     };

//     reader.readAsBinaryString(file);
//   };

//   return (
//     <div className="p-4">
//       <h2 className="text-xl mb-2">Excel → JSON</h2>
//       <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} />

//       <pre className="bg-gray-100 p-2 mt-4 text-sm">
//         {JSON.stringify(jsonData, null, 2)}
//       </pre>
//     </div>
//   );
// }


import * as XLSX from "xlsx";

export default function ExcelReader({ setJsonData }) {
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = (evt) => {
      const bstr = evt.target.result;
      const wb = XLSX.read(bstr, { type: "binary" });

      const wsname = wb.SheetNames[0];
      const ws = wb.Sheets[wsname];

      const data = XLSX.utils.sheet_to_json(ws);
      setJsonData(data); // directly update parent state
    };

    reader.readAsBinaryString(file);
  };

  return (
    <div className="p-4">
      <h2 className="text-xl mb-2">Excel → JSON</h2>
      <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} />
    </div>
  );
}
