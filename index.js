import { configDotenv } from "dotenv";
configDotenv()
import { HumanMessage,tool,createAgent } from "langchain";
import readline from "readline/promises";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { sendEmail } from "./mail.service.js";
import * as z from 'zod';
import { searchWeb } from "./searchWeb.service.js";




const emailTool = tool(
    sendEmail,
    {
        name:"emailTool",
        description:"use this tool to send email to anyone",
        schema:z.object({
            to:z.string().describe("the recipient email address"),
            html:z.string().describe("the html content of the email"),
            subject:z.string().describe("the subject of the email")
        })
    }
)
const webSearchTool = tool(
    searchWeb,
    {
      name:"webSearchTool" ,
      description:"smiple tool to search on web for latest info",
      schema:z.object({
        query:z.string().describe("the query that user want to search")
      })
    }
)



const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash-lite",
  apiKey: process.env.GOOGLE_GEMINI_API_KEY
});


const agent = createAgent({
    model,
    tools:[emailTool,webSearchTool]
})

const messages = []

while (true) {
    const userInput = await rl.question("\x1b[32mYou:\x1b[0m ")

    messages.push(new HumanMessage(userInput))
    
    const response = await agent.invoke({messages})

    messages.push(response)
console.log(response)
    // console.log(`\x1b[34m[AI]\x1b[0m ${response.content}`)
    
}



rl.close()