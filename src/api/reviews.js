import apiClient from "./axios";
export const getAllReviews = () =>{
    return apiClient.get('/reviews')
}