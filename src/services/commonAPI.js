import axios from "axios";

const commonAPI = async (httpMethod, url, reqBody, reqHeader) => {
  try {
    const response = await axios({
      method: httpMethod,
      url,
      data: reqBody,
      headers: reqHeader,
    });
    return response.data; // ✅ ONLY data
  } catch (error) {
    throw error; // ✅ let frontend catch it
  }
};

export default commonAPI;
