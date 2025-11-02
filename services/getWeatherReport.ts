import axios, { AxiosRequestConfig } from "axios"
import { WeatherApiResponse } from "./models/weather-data"
import {BASE_URL} from "@/constants/urls";

export async function getWeatherReport(query: string): Promise<WeatherApiResponse> {
    const options: AxiosRequestConfig = {
        method: "GET",
        url: `${BASE_URL}/forecast.json`,
        params: {
            q: query,
            days: 14,
            aqi: "yes",
            alerts: "no",
        },
    }

    try {
        const response = await axios.request<WeatherApiResponse>(options)
        return response.data
    } catch (error) {
        console.error("Error fetching weather data:", error)
        throw error
    }
}
