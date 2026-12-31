const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
});

const clean = (value, max = 150) => String(value || "").trim().slice(0, max);

function toBase64(bytes) {
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export async function onRequestPost({ request, env }) {
  if (!env.ENQUIRY_WEBHOOK_URL) {
    console.error("ENQUIRY_WEBHOOK_URL is not configured.");
    return json({ ok: false, error: "Our email service is temporarily unavailable. Please email daxonpharmaceuticals@gmail.com or call +91 94940 84733." }, 503);
  }

  const contentType = request.headers.get("content-type") || "";
  let payload;

  try {
    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();

      // Honeypot: return a neutral response without forwarding bot submissions.
      if (clean(form.get("website"), 200)) {
        return json({ ok: true, message: "Application submitted successfully." });
      }

      const name = clean(form.get("name"), 100);
      const phone = clean(form.get("phone"), 10);
      const location = clean(form.get("location"), 120);
      const qualification = clean(form.get("qualification"), 100);
      const resume = form.get("resume");

      if (!name || !phone || !location || !qualification || !resume || typeof resume.arrayBuffer !== "function") {
        return json({ ok: false, error: "Please complete all required fields and attach your resume." }, 400);
      }
      if (!/^\d{10}$/.test(phone)) {
        return json({ ok: false, error: "Please enter a valid 10-digit mobile number." }, 400);
      }
      if (!/\.(pdf|doc|docx)$/i.test(resume.name || "")) {
        return json({ ok: false, error: "Resume must be a PDF, DOC or DOCX file." }, 400);
      }
      if (resume.size <= 0 || resume.size > 5 * 1024 * 1024) {
        return json({ ok: false, error: "Resume file must be greater than 0 bytes and no larger than 5 MB." }, 400);
      }

      const bytes = new Uint8Array(await resume.arrayBuffer());
      const mimeByExtension = {
        pdf: "application/pdf",
        doc: "application/msword",
        docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      };
      const extension = resume.name.split(".").pop().toLowerCase();

      payload = {
        formType: "career",
        name,
        phone,
        location,
        qualification,
        resume: {
          fileName: clean(resume.name, 160),
          mimeType: mimeByExtension[extension],
          base64: toBase64(bytes)
        },
        source: "DAXON PHARMA Website",
        submittedAt: new Date().toISOString()
      };
    } else {
      let d;
      try {
        d = await request.json();
      } catch {
        return json({ ok: false, error: "Invalid form submission. Please try again." }, 400);
      }

      if (d.website) {
        return json({ ok: true, message: "Enquiry submitted successfully." });
      }

      const data = {
        name: clean(d.name, 100),
        firm: clean(d.firm, 120),
        type: clean(d.type, 100),
        city: clean(d.city, 100),
        phone: clean(d.phone, 20),
        message: clean(d.message, 2000)
      };

      if (!data.name || !data.type || !data.city || !data.phone) {
        return json({ ok: false, error: "Please complete all required fields." }, 400);
      }
      if (!/^[+0-9()\s-]{7,20}$/.test(data.phone)) {
        return json({ ok: false, error: "Please enter a valid contact number." }, 400);
      }

      payload = {
        formType: "enquiry",
        ...data,
        source: "DAXON PHARMA Website",
        submittedAt: new Date().toISOString()
      };
    }
  } catch (error) {
    console.error("Unable to read form submission:", error);
    return json({ ok: false, error: "Unable to read your submission. Please try again." }, 400);
  }

  try {
    const response = await fetch(env.ENQUIRY_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const responseText = await response.text();
    let webhookResult = {};
    try { webhookResult = JSON.parse(responseText); } catch { /* handled below */ }

    if (!response.ok || webhookResult.ok !== true) {
      console.error("Email webhook delivery failed:", response.status, responseText.slice(0, 500));
      return json({ ok: false, error: "We could not deliver your submission by email. Please try again later or contact DAXON PHARMA directly." }, 502);
    }

    return json({
      ok: true,
      message: payload.formType === "career"
        ? "Thank you! Your career application and resume have been sent successfully."
        : "Thank you! Your enquiry has been submitted successfully."
    });
  } catch (error) {
    console.error("Email webhook request error:", error);
    return json({ ok: false, error: "Unable to send your submission right now. Please email daxonpharmaceuticals@gmail.com or call +91 94940 84733." }, 502);
  }
}
