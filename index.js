import fs from "fs";
import dotenv from "dotenv";
import { OpenAI } from "openai";
import * as shapes from "./tools/d3Shapes.js";

dotenv.config();
const apiKey = process.env.MOONSHOT_API_KEY;
const client = new OpenAI({ apiKey, baseURL: "https://api.moonshot.ai/v1" });

// Define tool schemas that Kimi can call
const tools = [
  {
    type: "function",
    function: {
      name: "createSvgCanvas",
      description:
        "Create an SVG canvas with a given width and height. Must be called once before drawing any shapes.",
      parameters: {
        type: "object",
        properties: {
          width: {
            type: "number",
            description: "Width of the canvas in pixels",
          },
          height: {
            type: "number",
            description: "Height of the canvas in pixels",
          },
          selector: {
            type: "string",
            description: "Parent DOM selector (optional)",
            default: "body",
          },
        },
        required: ["width", "height"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "drawCircle",
      description:
        "Draw a circle by specifying its centre coordinates and radius. Optional stroke and fill colours may be provided.",
      parameters: {
        type: "object",
        properties: {
          cx: {
            type: "number",
            description: "X position of the circle centre",
          },
          cy: {
            type: "number",
            description: "Y position of the circle centre",
          },
          r: { type: "number", description: "Radius of the circle" },
          stroke: {
            type: "string",
            description: "Stroke colour",
            default: "black",
          },
          fill: { type: "string", description: "Fill colour", default: "none" },
        },
        required: ["cx", "cy", "r"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "drawRect",
      description:
        "Draw a rectangle given its top‑left corner position, width and height. Optional rx and ry values for rounded corners, and stroke and fill colours may be provided.",
      parameters: {
        type: "object",
        properties: {
          x: {
            type: "number",
            description: "X position of the rectangle’s top‑left corner",
          },
          y: {
            type: "number",
            description: "Y position of the rectangle’s top‑left corner",
          },
          width: { type: "number", description: "Width of the rectangle" },
          height: { type: "number", description: "Height of the rectangle" },
          rx: {
            type: "number",
            description: "X radius of the rectangle's rounded corners",
            default: 0,
          },
          ry: {
            type: "number",
            description: "Y radius of the rectangle's rounded corners",
            default: 0,
          },
          stroke: {
            type: "string",
            description: "Stroke colour",
            default: "black",
          },
          fill: { type: "string", description: "Fill colour", default: "none" },
        },
        required: ["x", "y", "width", "height"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "drawLineSegment",
      description: "Draw a straight line between two points.",
      parameters: {
        type: "object",
        properties: {
          x1: {
            type: "number",
            description: "X coordinate of the start point",
          },
          y1: {
            type: "number",
            description: "Y coordinate of the start point",
          },
          x2: { type: "number", description: "X coordinate of the end point" },
          y2: { type: "number", description: "Y coordinate of the end point" },
          stroke: {
            type: "string",
            description: "Stroke colour",
            default: "black",
          },
        },
        required: ["x1", "y1", "x2", "y2"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "drawText",
      description:
        "Render a text label at the specified position. You can supply stroke and fontSize if desired.",
      parameters: {
        type: "object",
        properties: {
          x: { type: "number", description: "X coordinate for the text" },
          y: { type: "number", description: "Y coordinate for the text" },
          text: { type: "string", description: "The text content" },
          stroke: {
            type: "string",
            description: "Stroke colour",
            default: "none",
          },
          fontSize: {
            type: "number",
            description: "Font size in pixels",
            default: 14,
          },
        },
        required: ["x", "y", "text"],
      },
    },
  },
  //   {
  //     type: 'function',
  //     function: {
  //       name: 'drawPathLine',
  //       description: 'Draw a polyline using d3.line() given an array of {x,y} points. Optional stroke and fill can be specified.',
  //       parameters: {
  //         type: 'object',
  //         properties: {
  //           points: {
  //             type: 'array',
  //             description: 'An ordered list of points with x and y coordinates',
  //             items: {
  //               type: 'object',
  //               properties: {
  //                 x: { type: 'number' },
  //                 y: { type: 'number' }
  //               },
  //               required: ['x', 'y']
  //             }
  //           },
  //           stroke: { type: 'string', description: 'Stroke colour', default: 'black' },
  //           fill:   { type: 'string', description: 'Fill colour', default: 'none' }
  //         },
  //         required: ['points']
  //       }
  //     }
  //   },
  {
    type: "function",
    function: {
      name: "drawArc",
      description:
        "Draw an arc using d3.arc(). Specify inner and outer radii and start/end angles in radians.",
      parameters: {
        type: "object",
        properties: {
          innerRadius: {
            type: "number",
            description: "Inner radius of the arc",
          },
          outerRadius: {
            type: "number",
            description: "Outer radius of the arc",
          },
          startAngle: { type: "number", description: "Start angle in radians" },
          endAngle: { type: "number", description: "End angle in radians" },
          stroke: {
            type: "string",
            description: "Stroke colour",
            default: "black",
          },
          fill: { type: "string", description: "Fill colour", default: "none" },
        },
        required: ["innerRadius", "outerRadius", "startAngle", "endAngle"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "drawCurve",
      description:
        "Draw a smooth curve from an array of points using a specified d3 curve type.",
      parameters: {
        type: "object",
        properties: {
          points: {
            type: "array",
            description: "Ordered list of {x,y} points for the curve",
            items: {
              type: "object",
              properties: {
                x: { type: "number" },
                y: { type: "number" },
              },
              required: ["x", "y"],
            },
          },
          curve: {
            type: "string",
            description:
              "Name of a built‑in d3 curve (e.g. curveBasis, curveCardinal, curveNatural, curveMonotoneX).",
            default: "curveBasis",
          },
          stroke: {
            type: "string",
            description: "Stroke colour",
            default: "black",
          },
          fill: { type: "string", description: "Fill colour", default: "none" },
        },
        required: ["points"],
      },
    },
  },
];

// Map tool names to implementations
function dispatchTool(name, args) {
  switch (name) {
    case "createSvgCanvas":
      return shapes.createSvgCanvas(args);
    case "drawCircle":
      return shapes.drawCircle(args);
    case "drawRect":
      return shapes.drawRect(args);
    case "drawLineSegment":
      return shapes.drawLineSegment(args);
    case "drawText":
      return shapes.drawText(args);
    case "drawArc":
      return shapes.drawArc(args);
    case "drawCurve":
      return shapes.drawCurve(args);
    // case 'drawPathLine':    return shapes.drawPathLine(args);
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

async function main() {
  const svgContent = fs.readFileSync(process.argv[2], "utf-8");
  const messages = [
    {
      role: "system",
      content: [
        "You are an assistant that converts SVG markup into D3.js code.",
        "You have access to drawing tools (functions) defined in the tools list.",
        "When converting SVG, you MUST call the appropriate tool for each shape (e.g. drawRect, drawCircle, drawLineSegment, drawText, drawArc, drawCurve).",
        "Do NOT write any drawing code yourself.  Only respond with tool calls until all parts of the SVG are handled.",
        "For shapes with non-solid fill styles, define patterns and masks before drawing shapes.",
        "For linear path segments, use the drawLineSegment tool. For curved path segments, use the drawCurve tool.",
        // 'When using drawCurve, select the curve type that best matches the original SVG’s shape.',
        "If a shape cannot be reliably expressed via a tool call, emit the equivalent SVG element via D3 selections.",
        "Once you have code snippets for every shape, combine those snippets into one D3.js script (ES module) as your final answer.  Import d3 at the top of the final script.",
        "Preserve transforms and styling attributes from the original SVG.",
      ].join("\n"),
    },
    {
      role: "user",
      content: `Convert the following SVG into D3.js code:\n\n${svgContent}`,
    },
  ];

  // conversation loop
  const finalChunks = [];
  let gatheringFinal = false;

  while (true) {
    const response = await client.chat.completions.create({
      model: "kimi-k2-0711-preview",
      messages,
      tools,
      tool_choice: "auto",
      temperature: 0,
      max_tokens: 4096,
    });
    const choice = response.choices[0];
    const finishReason = choice.finish_reason;
    const assistantMsg = choice.message;

    if (finishReason === "tool_calls") {
      // Add the assistant message that contains tool_calls to the history
      console.log("tool calls");
      messages.push(assistantMsg);

      // Execute each requested tool and return its result
      for (const call of assistantMsg.tool_calls) {
        const args = JSON.parse(call.function.arguments || "{}");
        const name = call.function.name;
        console.log(`Executing tool: ${name} with args:`, args);
        const result = dispatchTool(call.function.name, args);
        messages.push({
          role: "tool",
          name: call.function.name,
          tool_call_id: call.id, // include the tool_call_id
          content: result,
        });
      }
      continue;
    }

    if (finishReason === "length") {
      // Kimi reached max_tokens; append partial response and try again
      console.log("max tokens reached");
      messages.push(assistantMsg);
      // Start collecting final output
      gatheringFinal = true;
      finalChunks.push(assistantMsg.content.trim());
      continue;
    }

    if (finishReason === "stop") {
      // Add the final assistant message and output the code
      messages.push(assistantMsg);
      let finalCode;
      if (gatheringFinal) {
        // This is the last chunk of the long answer
        console.log("assembling chunks");
        finalChunks.push(assistantMsg.content.trim());
        finalCode = finalChunks.join("\n");
        fs.writeFileSync("output.js", finalCode, "utf-8");
        fs.writeFileSync("messages.js", JSON.stringify(messages, null, 2));
      } else {
        // Single-part answer
        console.log("writing output");
        finalCode = assistantMsg.content.trim();
        fs.writeFileSync("output.js", finalCode, "utf-8");
        fs.writeFileSync("messages.js", JSON.stringify(messages, null, 2));
      }
      console.log(finalCode);
      break;
      // const finalCode = assistantMsg.content.trim();
      // // const flattenedMessages = messages.toString();
      // console.log(finalCode);
      // fs.writeFileSync('output.js', finalCode, 'utf-8');
      // fs.writeFileSync('messages.js', JSON.stringify(messages, null, 2));
      // break;
    }

    // Unexpected finishReason – log and break
    console.log("Unexpected finish_reason:", finishReason);
    console.log(assistantMsg.content);
    break;
  }
}

main().catch(console.error);
