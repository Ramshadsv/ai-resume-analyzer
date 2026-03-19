const pdfParse = require("pdf-parse");
const fs = require("fs");

const extractTextFromPDF = async (filePath) => {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);

    return {
      text: data.text,
      pages: data.numpages,
      info: data.info,
    };
  } catch (error) {
    throw new Error(`PDF extraction failed: ${error.message}`);
  }
};

module.exports = { extractTextFromPDF };
