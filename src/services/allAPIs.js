import { serverURL } from "./serverURL";
import commonAPI from "./commonAPI";


export const registerUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/register`,reqBody,{})
}

export const loginUserAPI = async (reqBody) => {
    return await commonAPI('POST', `${serverURL}/api/login`, reqBody, {})
}

export const addEventAPI = async (reqBody, reqHeader) => {
  return await commonAPI("POST", `${serverURL}/api/events`, reqBody, reqHeader);
};

export const getEventsAPI = async (date) => {
  return await commonAPI("GET",`${serverURL}/api/view-events?date=${date}`,{},{});
};

export const updateEventAPI = async (id, reqBody, reqHeader) => {
  return await commonAPI("PUT",`${serverURL}/api/events/${id}`,reqBody,reqHeader);
};

export const deleteEventAPI = async (id, reqHeader) => {
  return await commonAPI("DELETE",`${serverURL}/api/events/${id}`,{},reqHeader);
};