import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { rateLimit } from "@/lib/rate-limit";
import { sanitizeInput, isValidEmail } from "@/lib/utils";

// Rate limiting: 10 requests per minute per IP for newsletter signup
const limiter = rateLimit({
  interval: 60 * 1000, // 60 seconds
  uniqueTokenPerInterval: 500, // Limit to 500 unique IPs per interval
});

// Validation schema
const newsletterSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const { success } = await limiter.check(request, 10, "CACHE_TOKEN");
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
    const { email } = newsletterSchema.parse(body);

    // Sanitize and validate email
    const sanitizedEmail = sanitizeInput(email);
    
    if (!isValidEmail(sanitizedEmail)) {
      return NextResponse.json(
        { 
          success: false, 
          message: "Invalid email address" 
        },
        { status: 400 }
      );
    }

    // Log subscription attempt for audit
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
    console.log(`Newsletter subscription attempt for email: ${sanitizedEmail} from IP: ${ip}`);

    // In production, you would:
    // 1. Store the email in your database
    // 2. Send a confirmation email
    // 3. Add to your email marketing service (Mailchimp, ConvertKit, etc.)
    
    // For now, we'll simulate a successful subscription
    console.log(`Newsletter subscription successful for: ${sanitizedEmail}`);

    return NextResponse.json({
      success: true,
      message: "Successfully subscribed to newsletter"
    });

  } catch (error) {
    console.error("Newsletter API error:", error);

    // Handle validation errors
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          success: false, 
          message: "Invalid email address" 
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
