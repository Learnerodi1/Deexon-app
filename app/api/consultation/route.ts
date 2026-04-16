import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    // ✅ Ensure correct content type
    const contentType = req.headers.get("content-type");

    if (!contentType || !contentType.includes("application/json")) {
      return Response.json(
        { error: "Invalid content type" },
        { status: 400 }
      );
    }

    // ✅ Safe JSON parsing
    let data: any;
    try {
      data = await req.json();
    } catch {
      console.error("Invalid JSON body ❌");
      return Response.json(
        { error: "Invalid or empty request body" },
        { status: 400 }
      );
    }

    console.log("Received data:", data);

    const {
      fullName,
      email,
      phone,
      businessName,
      location,
      service,
      description,
    } = data;

    // ✅ Validate required fields
    if (!fullName || !email || !phone || !service || !description) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // ✅ Validate ENV VARIABLES (THIS FIXES YOUR SMTP ERROR)
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.error("Missing SMTP credentials ❌");

      return Response.json(
        { error: "Server email configuration error" },
        { status: 500 }
      );
    }

    // ✅ Create transporter (stable Gmail config)
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // ✅ Verify connection
    try {
      await transporter.verify();
      console.log("SMTP ready ✅");
    } catch (err) {
      console.error("SMTP verification failed ❌", err);

      return Response.json(
        { error: "Email service not available" },
        { status: 500 }
      );
    }

    // ✅ Send email
    await transporter.sendMail({
      from: `"Deexon Website" <${process.env.SMTP_USER}>`,
      to: "Deexonsolution247@gmail.com",
      subject: `Consultation: ${service} - ${fullName}`,
      replyTo: email,
      html: `
        <h2>New Consultation Request</h2>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Business Name:</strong> ${businessName}</p>
        <p><strong>Location:</strong> ${location}</p>
        <p><strong>Service:</strong> ${service}</p>
        <p><strong>Description:</strong></p>
        <p>${description}</p>
      `,
    });

    console.log("Email sent 📧");

    return Response.json({ message: "Success" });

  } catch (error: any) {
    console.error("Server error ❌", error);

    return Response.json(
      {
        error: "Failed to send email",
        details: error.message,
      },
      { status: 500 }
    );
  }
}