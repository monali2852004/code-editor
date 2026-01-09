import axios from "/node_modules/.vite/deps/axios.js?v=b7ec9d2c";
import { LANGUAGE_VERSIONS } from "/src/constants.js";

export const executeCode = async (language, sourceCode) => {
  try {
    const response = await axios.post(
      "https://emkc.org/api/v2/piston/execute",
      {
        language: language,
        version: LANGUAGE_VERSIONS[language] || "*",
        files: [{ content: sourceCode }],
      }
    );
    return response.data;
  } catch (error) {
    console.error("Code execution failed:", error.response || error.message);
    throw error;
  }
};  