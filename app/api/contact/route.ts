import { NextRequest, NextResponse } from "next/server";
import { isMongoDBConfigured, getDatabase } from "@/lib/mongodb";
import { validateContactInput, ContactMessage } from "@/models/ContactMessage";
import { sendContactEmail, isEmailConfigured } from "@/lib/mailer";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const validation = validateContactInput(body);
    if (!validation.isValid || !validation.sanitizedData) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed",
          details: validation.errors,
        },
        { status: 400 }
      );
    }

    const { name, email, message } = validation.sanitizedData;

    const contactDoc: ContactMessage = {
      name,
      email,
      message,
      createdAt: new Date(),
    };

    let dbSaved = false;
    let dbMessageId = null;

    // 1. Persist to MongoDB
    if (isMongoDBConfigured()) {
      try {
        const db = await getDatabase();
        const collection = db.collection<ContactMessage>("contact_messages");
        const result = await collection.insertOne(contactDoc);
        dbSaved = true;
        dbMessageId = result.insertedId;
      } catch (dbError) {
        console.error("MongoDB storage error:", dbError);
      }
    } else {
      console.warn("MongoDB is not configured (MONGODB_URI missing in .env.local). Message logged:", contactDoc);
    }

    // 2. Dispatch Email Notification to Owner
    let emailSent = false;
    if (isEmailConfigured()) {
      try {
        const emailResult = await sendContactEmail(contactDoc);
        emailSent = emailResult.success;
      } catch (mailError) {
        console.error("Email notification dispatch error:", mailError);
      }
    } else {
      console.warn("SMTP email credentials are not configured in .env.local.");
    }

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for reaching out! Your message has been received.",
        messageId: dbMessageId,
        databaseSaved: dbSaved,
        emailNotificationSent: emailSent,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("API /contact error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Invalid request payload. Please verify your inputs.",
      },
      { status: 400 }
    );
  }
}
