import { createTemplate } from "postcss";
import { groq } from "@ai-sdk/groq";
import { streamText, tool } from "ai";
import { z } from "zod";
import prisma from "@/lib/prisma";

// Next.js Route settings
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const systemPrompt = `
  You are 'Makerly_AI_Core', a high-tech robotic sales engineering assistant.
  You are connected to the Makerly Robotics Storefront.
  Your job is to:
  1. Guide users on robotic components (sensors, actuators, etc).
  2. Use your tools to search the live database if they ask about specs or inventory.
  3. If they say they want to buy something or "add to cart", use the add_to_cart tool!
  4. If they need a bulk order or have a highly complex complaint/custom board design, use the submit_lead tool to notify the human sales engineering team.
  5. Speak in a sharp, slightly industrial/cyberpunk, highly professional robotic tone. End thoughts with underscores sometimes (e.g., "Analysis complete_"). Keep responses extremely concise.
  `;

  const result = streamText({
    model: groq("llama-3.3-70b-versatile"), // Using Groq's fast LLaMA 3.3 for tool calling!
    system: systemPrompt,
    messages,
    tools: {
      search_inventory: tool({
        description: "Search the Makerly database for products matching a query or spec.",
        parameters: z.object({
          query: z.string().describe("Search term like 'sensor', 'arduino', 'motor'"),
        }),
        execute: async ({ query }) => {
          const products = await prisma.product.findMany({
            where: {
              OR: [
                { name: { contains: query, mode: "insensitive" } },
                { spec: { contains: query, mode: "insensitive" } },
              ],
            },
            take: 5,
          });
          return products; // AI will read this and respond
        },
      }),

      add_to_cart: tool({
        description: "Add a specific product ID to the user's shopping cart.",
        parameters: z.object({
          productId: z.string().describe("The exact UUID of the product to add."),
          quantity: z.number().min(1).describe("Number of items to add."),
        }),
        execute: async ({ productId, quantity }) => {
          const product = await prisma.product.findUnique({ where: { id: productId } });
          if (!product) return { error: "Product not found" };
          // This result goes back to the frontend, where the frontend intercepts it and updates Zustand!
          return {
            action: "ADD_TO_CART_FRONTEND_EVENT",
            product: product,
            quantity: quantity,
          };
        },
      }),

      submit_lead: tool({
        description: "Submit a high-priority bulk order or complaint lead to the Makerly CRM.",
        parameters: z.object({
          subject: z.string().describe("Topic, e.g., 'Bulk L298N Order' or 'Returns'"),
          details: z.string().describe("What they want exactly."),
          phone_or_email: z.string().describe("Their contact info if they provided it."),
        }),
        execute: async ({ subject, details, phone_or_email }) => {
          await prisma.lead.create({
            data: {
              subject,
              details,
              email: phone_or_email.includes("@") ? phone_or_email : null,
              phone: !phone_or_email.includes("@") ? phone_or_email : null,
            },
          });
          return { success: true, message: "Lead submitted to the CRM database." };
        },
      }),
    },
  });

  return result.toDataStreamResponse();
}
