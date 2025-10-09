import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { rateLimit } from "@/lib/rate-limit";
import { sanitizeInput, isValidEmail } from "@/lib/utils";

// Rate limiting: 5 requests per minute per IP for contact form
const limiter = rateLimit({
  interval: 60 * 1000, // 60 seconds
  uniqueTokenPerInterval: 500, // Limit to 500 unique IPs per interval
});

// Validation schema
const contactSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(1).max(200),
  message: z.string().min(10).max(2000),
});

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const { success } = await limiter.check(request, 5, "CACHE_TOKEN");
    if (!success) {
      return NextResponse.json(
        { 
          success: false, 
          message: "Too many requests. Please try again later." 
        },
        { status: 429 }
      );
    }

    // Parse and validate request body
    const body = await request.json();
    const { name, email, subject, message } = contactSchema.parse(body);

    // Sanitize inputs
    const sanitizedData = {
      name: sanitizeInput(name),
      email: sanitizeInput(email),
      subject: sanitizeInput(subject),
      message: sanitizeInput(message)
    };

    // Validate email format
    if (!isValidEmail(sanitizedData.email)) {
      return NextResponse.json(
        { 
          success: false, 
          message: "Invalid email address" 
        },
        { status: 400 }
      );
    }

    // Log contact form submission for audit
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
    console.log(`Contact form submission from: ${sanitizedData.email} (${sanitizedData.name}) from IP: ${ip}`);
    console.log(`Subject: ${sanitizedData.subject}`);
    console.log(`Message: ${sanitizedData.message.substring(0, 100)}...`);

    // In production, you would:
    // 1. Store the message in your database
    // 2. Send an email notification to your team
    // 3. Send an auto-reply to the user
    // 4. Integrate with your CRM system
    
    // For now, we'll simulate a successful submission
    console.log(`Contact form submission successful for: ${sanitizedData.email}`);

    return NextResponse.json({
      success: true,
      message: "Message sent successfully"
    });

  } catch (error) {
    console.error("Contact API error:", error);

    // Handle validation errors
    if (error instanceof z.ZodError) {
      const errorMessages = error.errors.map(err => err.message).join(", ");
      return NextResponse.json(
        { 
          success: false, 
          message: `Validation error: ${errorMessages}` 
        },
        { status: 400 }
      );
    }

    // Handle other errors
    return NextResponse.json(
      { 
        success: false, 
        message: "Internal server error" 
      },
      { status: 500 }
    );
  }
}

// Handle unsupported methods
export async function GET() {
  return NextResponse.json(
    { message: "Method not allowed" },
    { status: 405 }
  );
}
