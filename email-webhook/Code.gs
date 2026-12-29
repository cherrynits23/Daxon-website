// Deploy as a Google Apps Script Web App (Execute as Me).


//function doPost(e){try{var d=JSON.parse(e.postData.contents||"{}");["name","type","city","phone"].forEach(function(k){if(!String(d[k]||"").trim())throw new Error("Missing "+k)});var body=["New DAXON PHARMA website enquiry","","Name: "+(d.name||""),"Firm: "+(d.firm||""),"Type: "+(d.type||""),"City/District: "+(d.city||""),"Phone: "+(d.phone||""),"","Message:",(d.message||"")].join("\n");MailApp.sendEmail("daxonpharmaceuticals@gmail.com","DAXON PHARMA enquiry - "+d.type,body);return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON)}catch(err){return ContentService.createTextOutput(JSON.stringify({ok:false,error:String(err)})).setMimeType(ContentService.MimeType.JSON)}}



// Deploy this project as a Google Apps Script Web App (Execute as: Me).
// Receives business enquiries and career applications from the Cloudflare Pages Function.

function doPost(e) {
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    var recipient = "daxonpharmaceuticals@gmail.com";
    var subject;
    var body;
    var options = {};

    if (d.formType === "career") {
      ["name", "phone", "location", "qualification"].forEach(function (key) {
        if (!String(d[key] || "").trim()) throw new Error("Missing " + key);
      });
      if (!/^\d{10}$/.test(String(d.phone))) throw new Error("Invalid mobile number");
      if (!d.resume || !d.resume.base64 || !d.resume.fileName) throw new Error("Resume is missing");

      var fileName = String(d.resume.fileName).replace(/[^a-zA-Z0-9._ -]/g, "_").slice(0, 160);
      var extension = fileName.split(".").pop().toLowerCase();
      var mimeTypes = {
        pdf: "application/pdf",
        doc: "application/msword",
        docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      };
      if (!mimeTypes[extension]) throw new Error("Unsupported resume format");

      var bytes = Utilities.base64Decode(d.resume.base64);
      if (!bytes || bytes.length === 0 || bytes.length > 5 * 1024 * 1024) throw new Error("Invalid resume file size");
      var attachment = Utilities.newBlob(bytes, mimeTypes[extension], fileName);

      subject = "DAXON PHARMA Career Application - " + String(d.name).slice(0, 80);
      body = [
        "New career application received through the DAXON PHARMA website.",
        "",
        "Full Name: " + d.name,
        "Mobile Number: " + d.phone,
        "Current Location: " + d.location,
        "Qualification: " + d.qualification,
        "",
        "Resume: Attached",
        "Submitted At: " + (d.submittedAt || "Not provided")
      ].join("\n");
      options.attachments = [attachment];
    } else {
      ["name", "type", "city", "phone"].forEach(function (key) {
        if (!String(d[key] || "").trim()) throw new Error("Missing " + key);
      });
      subject = "DAXON PHARMA Website Enquiry - " + String(d.type).slice(0, 80);
      body = [
        "New DAXON PHARMA website enquiry",
        "",
        "Name: " + (d.name || ""),
        "Firm: " + (d.firm || ""),
        "Type: " + (d.type || ""),
        "City/District: " + (d.city || ""),
        "Phone: " + (d.phone || ""),
        "",
        "Message:",
        (d.message || ""),
        "",
        "Submitted At: " + (d.submittedAt || "Not provided")
      ].join("\n");
    }

    MailApp.sendEmail({ to: recipient, subject: subject, body: body, attachments: options.attachments || [] });
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    console.error(err);
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}
