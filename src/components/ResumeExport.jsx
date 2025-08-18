import React, { useRef } from "react";
import { ReactToPrint } from "react-to-print"; // ✅ named import
import ResumePreview from "./ResumePreview"; // make sure this is correctly exported

const ResumeExport = ({ resumeData }) => {
  const printRef = useRef();

  return (
    <div>
      <div className="hidden">
        <div ref={printRef}>
          <ResumePreview resumeData={resumeData} />
        </div>
      </div>

      <ReactToPrint
        trigger={() => (
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Download as PDF
          </button>
        )}
        content={() => printRef.current}
        documentTitle={`Resume_${resumeData.personalInfo?.name || "user"}`}
        pageStyle={`@page { size: A4; margin: 1cm } body { -webkit-print-color-adjust: exact; }`}
      />
    </div>
  );
};

export default ResumeExport;
