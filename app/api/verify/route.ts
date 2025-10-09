import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { rateLimit } from "@/lib/rate-limit";
import { sanitizeInput } from "@/lib/utils";

// Rate limiting: 60 requests per minute per IP
const limiter = rateLimit({
  interval: 60 * 1000, // 60 seconds
  uniqueTokenPerInterval: 500, // Limit to 500 unique IPs per interval
});

// Validation schema
const verifySchema = z.object({
  studentId: z.string().min(1).max(100).regex(/^[A-Z0-9-]+$/, "Invalid certificate ID format"),
});

// Mock database - in production, this would be a real database
const mockCertificates = [
  {
    id: "VER-2025-0001",
    name: "John Smith",
    course: "Certified Ethical Hacker (CEH)",
    issuedAt: "2024-01-15",
    status: "verified",
    certificateUrl: "https://example.com/certificates/VER-2025-0001.pdf"
  },
  {
    id: "VER-2025-0002",
    name: "Jane Doe",
    course: "Certified Information Security Manager (CISM)",
    issuedAt: "2024-01-10",
    status: "verified",
    certificateUrl: "https://example.com/certificates/VER-2025-0002.pdf"
  },
  {
    id: "PEND-2025-0003",
    name: "Bob Johnson",
    course: "Certified Information Systems Security Professional (CISSP)",
    issuedAt: "2024-01-20",
    status: "pending",
    eta: "2024-01-25"
  },
  {
    id: "VER-2025-0004",
    name: "Alice Brown",
    course: "CompTIA Security+",
    issuedAt: "2024-01-12",
    status: "verified",
    certificateUrl: "https://example.com/certificates/VER-2025-0004.pdf"
  }
];

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const { success } = await limiter.check(request, 60, "CACHE_TOKEN");
    if (!success) {
      return NextResponse.json(
        { 
          status: "failed", 
          message: "Too many requests. Please try again later." 
        },
        { status: 429 }
      );
    }

    // Parse and validate request body
    const body = await request.json();
    const { studentId } = verifySchema.parse(body);

    // Sanitize input
    const sanitizedStudentId = sanitizeInput(studentId);

    // Log verification attempt for audit
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
    console.log(`Verification attempt for ID: ${sanitizedStudentId} from IP: ${ip}`);

    // Find certificate in mock database
    const certificate = mockCertificates.find(cert => cert.id === sanitizedStudentId);

    if (!certificate) {
      // Log failed verification attempt
      console.log(`Failed verification attempt for ID: ${sanitizedStudentId}`);
      
      return NextResponse.json({
        status: "failed",
        message: "Certificate not found or invalid ID"
      });
    }

    // Return appropriate response based on certificate status
    if (certificate.status === "verified") {
      return NextResponse.json({
        status: "verified",
        details: {
          id: certificate.id,
          name: certificate.name,
          course: certificate.course,
          issuedAt: certificate.issuedAt,
          certificateUrl: certificate.certificateUrl
        }
      });
    } else if (certificate.status === "pending") {
      return NextResponse.json({
        status: "pending",
        eta: certificate.eta
      });
    } else {
      return NextResponse.json({
        status: "failed",
        message: "Certificate verification failed"
      });
    }

  } catch (error) {
    console.error("Verification API error:", error);

    // Handle validation errors
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          status: "failed", 
          message: "Invalid certificate ID format" 
        },
        { status: 400 }
      );
    }

    // Handle other errors
    return NextResponse.json(
      { 
        status: "failed", 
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
