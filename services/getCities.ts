import { LocationSearchResponse } from "./models/cities"
import {BASE_URL} from "@/constants/urls";
import axios, {AxiosResponse} from "axios";

export async function getCities(query: string): Promise<LocationSearchResponse> {
    const options = {
        method: "GET",
        url: `${BASE_URL}/search.json`,
        params: {
            q: query,
        },
    }

    try {
        const response: AxiosResponse<LocationSearchResponse> =
            await axios.request<LocationSearchResponse>(options)
        return response.data
    } catch (error) {
        console.error("Error fetching cities:", error)
        throw error
    }
}
