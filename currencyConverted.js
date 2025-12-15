import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js"; // used to make a connection bewtween MCP client and LLM
import {z} from "zod"

//create a MCP SERVER
const server=new McpServer({
    name:"Currency Converter MCP Server",
    version:"1.0.0"
})

server.tool(
    "convertCurrency",
    "Convert amount from one currency to another"
)

// Start the server with stdio transport
async function startServer() {
    const transport=new StdioServerTransport();
    await server.connect(transport);
    console.log("MCP convert currency server started");
}

startServer().catch((error)=>{
    console.log("Failed to Start MCP server",error);
    process.exit(1)
})