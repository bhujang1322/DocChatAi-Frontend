import axios from "axios"

import { getApiBaseUrl } from "@/lib/apiBaseUrl"

const api = axios.create({
  baseURL: getApiBaseUrl(),
})

export default api
