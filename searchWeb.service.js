import { tavily } from "@tavily/core"
import { configDotenv } from "dotenv";
configDotenv();

const tvly = tavily({ apiKey: process.env.TAVILY_API_KEY  });


export async function searchWeb({query}){
const response = await tvly.search(query);
// console.log(response.results[0].content);

return response.results[0].content;
}


