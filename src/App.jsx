// import ExcelReader from "./ExcelReader";
// import PdfCreator from "./PdfCreator";

// export default function App() {
//   return (
//     <div className="p-6">
//       <ExcelReader />
//       <hr className="my-6" />
//       <PdfCreator />
//     </div>
//   );
// }

import { useState } from "react";
import ExcelReader from "./ExcelReader";
import PdfCreator from "./PdfCreator";

export default function App() {
  const [excelData, setExcelData] = useState([]);

  return (
    <div className="p-6">
      {/* Pass setter to ExcelReader */}
      <ExcelReader setJsonData={setExcelData} />

      <hr className="my-6" />

      {/* Pass data to PdfCreator */}
      <PdfCreator dataArray={excelData} />
    </div>
  );
}
