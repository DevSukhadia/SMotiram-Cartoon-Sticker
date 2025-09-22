// import * as XLSX from 'xlsx';
// import jsPDF from "jspdf";

// export default function PdfCreator() {
//   // Get array from localStorage
//   const dataArray = JSON.parse(localStorage.getItem("excelData")) || [];
//   const data = dataArray[0] || {}; // take only first element

//   console.log("Data for PDF:", data);

//     const generateLabel = () => {
//   if (!dataArray.length) return;

//   dataArray.forEach((dataItem) => {
//     const doc = new jsPDF({
//       orientation: "landscape",
//       unit: "mm",
//       format: "A4",
//     });

//     const rowHeight = 10;

//     const drawLabel = (data, offsetY = 0) => {
//       doc.setLineWidth(0.5);
//       doc.rect(10, 5 + offsetY, 270, 95);

//       doc.setFontSize(21);
//       doc.setFont("helvetica", "bold");
//       doc.text(
//         `Frozen Product | Store Below -18°C | Batch No.: ${data.batch || ""}`,
//         145,
//         14 + offsetY,
//         { align: "center" }
//       );
//       doc.line(10, 17 + offsetY, 280, 17 + offsetY);

//       doc.line(10, 42 + offsetY, 280, 42 + offsetY);

//       doc.setFontSize(44);
//       doc.text(`${data.item || ""}`, 145, 35 + offsetY, { align: "center" });

//       doc.setFontSize(20);
//       doc.setFont("helvetica", "bold");

//       let formattedDate = "";
//       if (data.bb) {
//         const jsDate = XLSX.SSF.parse_date_code(data.bb);
//         formattedDate = `${jsDate.d}-${jsDate.m}-${jsDate.y}`;
//       }

//       const rows = [
//         ["NO. OF PACK", `${data.no || ""}`],
//         ["NET. WT.", `${data.net || ""}`],
//         ["GROSS WT. / CASE", `${data.gross || ""}`],
//         ["BEST BEFORE", `${formattedDate}`],
//       ];

//       const startY = 48 + offsetY;
//       rows.forEach(([key, value], i) => {
//         const y = startY + i * rowHeight + 2;
//         doc.text(key + " : " + value, 140, y + i, { align: "center", maxWidth: 140 });
//         // doc.text(value, 270, y, { align: "right" });
//         doc.line(10, y + 2 + i, 280, y + 2 + i);
//       });

//       doc.setFontSize(20);
//       doc.text(
//         "IMPORTED BY S MOTIRAM INTERNATIONAL PVT LTD WLL (BAHRAIN)",
//         145,
//         98 + offsetY,
//         { align: "center", maxWidth: 240 }
//       );
//     };

//     // Draw top & bottom labels
//     drawLabel(dataItem, 0);
//     drawLabel(dataItem, 100);

//     // Save PDF for this element
//     doc.save(`${dataItem.item || "label"} ${dataItem.net || ""} X ${dataItem.no || ""}.pdf`);
//   });
// };

//   return (
//     <div className="p-4">
//       <button
//         onClick={generateLabel}
//         className="bg-green-600 text-white px-4 py-2 rounded"
//       >
//         Download 2 Labels PDF (Top & Bottom)
//       </button>
//     </div>
//   );
// }

import * as XLSX from "xlsx";
import jsPDF from "jspdf";

export default function PdfCreator({ dataArray }) {
  const generateLabel = () => {
    if (!dataArray.length) return;

    dataArray.forEach((dataItem) => {
      const doc = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "A4",
      });

      const rowHeight = 10;

      const drawLabel = (data, offsetY = 0) => {
        doc.setLineWidth(0.5);
        doc.rect(10, 5 + offsetY, 270, 95);

        doc.setFontSize(21);
        doc.setFont("helvetica", "bold");
        doc.text(
          `Frozen Product | Store Below -18°C | Batch No.: ${data.batch || ""}`,
          145,
          14 + offsetY,
          { align: "center" }
        );
        doc.line(10, 17 + offsetY, 280, 17 + offsetY);

        doc.line(10, 42 + offsetY, 280, 42 + offsetY);

        doc.setFontSize(44);
        doc.text(`${data.item || ""}`, 145, 35 + offsetY, { align: "center" });

        doc.setFontSize(20);
        doc.setFont("helvetica", "bold");

        let formattedDate = "";
        if (data.bb) {
          const jsDate = XLSX.SSF.parse_date_code(data.bb);
          formattedDate = `${jsDate.d}-${jsDate.m}-${jsDate.y}`;
        }

        const rows = [
          ["NO. OF PACK", `${data.no || ""}`],
          ["NET. WT.", `${data.net || ""}`],
          ["GROSS WT. / CASE", `${data.gross || ""}`],
          ["BEST BEFORE", `${formattedDate}`],
        ];

        const startY = 48 + offsetY;
        rows.forEach(([key, value], i) => {
          const y = startY + i * rowHeight + 2;
          doc.text(
            key + " : " + value,
            140,
            y + i,
            { align: "center", maxWidth: 140 }
          );
          doc.line(10, y + 2 + i, 280, y + 2 + i);
        });

        doc.setFontSize(20);
        doc.text(
          "IMPORTED BY S MOTIRAM INTERNATIONAL PVT LTD WLL (BAHRAIN)",
          145,
          98 + offsetY,
          { align: "center", maxWidth: 240 }
        );
      };

      drawLabel(dataItem, 0);
      drawLabel(dataItem, 100);

      doc.save(
        `${dataItem.item || "label"} ${dataItem.net || ""} X ${dataItem.no || ""}.pdf`
      );
    });
  };

  return (
    <div className="p-4">
      <button
        onClick={generateLabel}
        className="bg-green-600 text-white px-4 py-2 rounded"
        disabled={!dataArray.length}
      >
        Download 2 Labels PDF (Top & Bottom)
      </button>
    </div>
  );
}
