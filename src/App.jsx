import ExcelReader from "./ExcelReader";
import PdfCreator from "./PdfCreator";

export default function App() {
  return (
    <div className="p-6">
      <ExcelReader />
      <hr className="my-6" />
      <PdfCreator />
    </div>
  );
}