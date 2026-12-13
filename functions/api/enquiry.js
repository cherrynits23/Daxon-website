
// const json = (data, status = 200) => {
//   return new Response(JSON.stringify(data), {
//     status,
//     headers: {
//       "Content-Type": "application/json",
//       "Cache-Control": "no-store"
//     }
//   });
// };

// export async function onRequestPost({ request, env }) {

//   // =====================================
//   // 1. READ FORM DATA
//   // =====================================

//   let d;

//   try {
//     d = await request.json();
//   } catch (error) {
//     return json({
//       ok: false,
//       error: "Invalid form submission. Please try again."
//     }, 400);
//   }

//   // =====================================
//   // 2. SPAM PROTECTION
//   // =====================================

//   if (d.website) {
//     return json({
//       ok: true,
//       message: "Enquiry submitted successfully."
//     });
//   }

//   // =====================================
//   // 3. CLEAN FORM DATA
//   // =====================================

//   const data = {};

//   for (const key of [
//     "name",
//     "firm",
//     "type",
//     "city",
//     "phone",
//     "message"
//   ]) {
//     data[key] = String(d[key] || "")
//       .trim()
//       .slice(0, key === "message" ? 2000 : 150);
//   }

//   // =====================================
//   // 4. VALIDATE REQUIRED FIELDS
//   // =====================================

//   if (
//     !data.name ||
//     !data.type ||
//     !data.city ||
//     !data.phone
//   ) {
//     return json({
//       ok: false,
//       error: "Please complete all required fields."
//     }, 400);
//   }

//   // =====================================
//   // 5. VALIDATE PHONE NUMBER
//   // =====================================

//   if (!/^[+0-9()\s-]{7,20}$/.test(data.phone)) {
//     return json({
//       ok: false,
//       error: "Please enter a valid contact number."
//     }, 400);
//   }

//   // =====================================
//   // 6. CHECK WEBHOOK CONFIGURATION
//   // =====================================

//   if (!env.ENQUIRY_WEBHOOK_URL) {

//     console.error(
//       "ERROR: ENQUIRY_WEBHOOK_URL is not configured."
//     );

//     return json({
//       ok: false,
//       error: "Our email service is temporarily unavailable. Please email daxonpharmaceuticals@gmail.com or call +91 94940 84733."
//     }, 503);
//   }

//   // =====================================
//   // 7. PREPARE ENQUIRY DETAILS
//   // =====================================

//   const payload = {
//     name: data.name,
//     firm: data.firm,
//     type: data.type,
//     city: data.city,
//     phone: data.phone,
//     message: data.message,
//     source: "DAXON PHARMA Website",
//     submittedAt: new Date().toISOString()
//   };

//   // =====================================
//   // 8. SEND ENQUIRY TO WEBHOOK
//   // =====================================

//   try {

//     const response = await fetch(
//       env.ENQUIRY_WEBHOOK_URL,
//       {
//         method: "POST",

//         headers: {
//           "Content-Type": "application/json"
//         },

//         body: JSON.stringify(payload)
//       }
//     );

//     if (!response.ok) {

//       console.error(
//         "Webhook delivery failed:",
//         response.status
//       );

//       return json({
//         ok: false,
//         error: "Unable to deliver your enquiry right now. Please try again later or contact DAXON PHARMA."
//       }, 502);
//     }

//     // =====================================
//     // 9. SUCCESS RESPONSE
//     // =====================================

//     return json({
//       ok: true,
//       message: "Thank you! Your enquiry has been submitted successfully."
//     });

//   } catch (error) {

//     console.error(
//       "Enquiry delivery error:",
//       error
//     );

//     return json({
//       ok: false,
//       error: "Unable to deliver your enquiry. Please email daxonpharmaceuticals@gmail.com or call +91 94940 84733."
//     }, 502);
//   }
// }

// // const json=(d,s=200)=>new Response(JSON.stringify(d),{status:s,headers:{"Content-Type":"application/json","Cache-Control":"no-store"}});
// // export async function onRequestPost({request,env}){let d;try{d=await request.json()}catch{return json({error:"Invalid form submission."},400)}if(d.website)return json({ok:true});for(const k of ["name","firm","type","city","phone","message"])d[k]=String(d[k]||"").trim().slice(0,k==="message"?2000:150);if(!d.name||!d.type||!d.city||!d.phone)return json({error:"Please complete all required fields."},400);if(!/^[+0-9()\\-\\s]{7,20}$/.test(d.phone))return json({error:"Please enter a valid contact number."},400);if(!env.ENQUIRY_WEBHOOK_URL)return json({error:"Email delivery is not configured yet. Please email daxonpharmaceuticals@gmail.com or call +91 94940 84733."},503);try{const r=await fetch(env.ENQUIRY_WEBHOOK_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...d,source:"DAXON PHARMA website"})});if(!r.ok)return json({error:"Unable to deliver the enquiry right now. Please contact us by email or phone."},502);return json({ok:true})}catch{return json({error:"Unable to deliver the enquiry right now. Please contact us by email or phone."},502)}}



const json = (data, status = 200) => {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store"
    }
  });
};

export async function onRequestPost({ request, env }) {

  // =====================================
  // 1. READ FORM DATA
  // =====================================

  let d;

  try {
    d = await request.json();
  } catch (error) {
    return json({
      ok: false,
      error: "Invalid form submission. Please try again."
    }, 400);
  }

  // =====================================
  // 2. SPAM PROTECTION
  // =====================================

  if (d.website) {
    return json({
      ok: true,
      message: "Enquiry submitted successfully."
    });
  }

  // =====================================
  // 3. CLEAN FORM DATA
  // =====================================

  const data = {};

  for (const key of [
    "name",
    "firm",
    "type",
    "city",
    "phone",
    "message"
  ]) {
    data[key] = String(d[key] || "")
      .trim()
      .slice(0, key === "message" ? 2000 : 150);
  }

  // =====================================
  // 4. VALIDATE REQUIRED FIELDS
  // =====================================

  if (
    !data.name ||
    !data.type ||
    !data.city ||
    !data.phone
  ) {
    return json({
      ok: false,
      error: "Please complete all required fields."
    }, 400);
  }

  // =====================================
  // 5. VALIDATE PHONE NUMBER
  // =====================================

  if (!/^[+0-9()\s-]{7,20}$/.test(data.phone)) {
    return json({
      ok: false,
      error: "Please enter a valid contact number."
    }, 400);
  }

  // =====================================
  // 6. CHECK WEBHOOK CONFIGURATION
  // =====================================

  if (!env.ENQUIRY_WEBHOOK_URL) {

    console.error(
      "ERROR: ENQUIRY_WEBHOOK_URL is not configured."
    );

    return json({
      ok: false,
      error: "Our email service is temporarily unavailable. Please email daxonpharmaceuticals@gmail.com or call +91 94940 84733."
    }, 503);
  }

  // =====================================
  // 7. PREPARE ENQUIRY DETAILS
  // =====================================

  const payload = {
    name: data.name,
    firm: data.firm,
    type: data.type,
    city: data.city,
    phone: data.phone,
    message: data.message,
    source: "DAXON PHARMA Website",
    submittedAt: new Date().toISOString()
  };

  // =====================================
  // 8. SEND ENQUIRY TO WEBHOOK
  // =====================================

  try {

    const response = await fetch(
      env.ENQUIRY_WEBHOOK_URL,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(payload)
      }
    );

    if (!response.ok) {

      console.error(
        "Webhook delivery failed:",
        response.status
      );

      return json({
        ok: false,
        error: "Unable to deliver your enquiry right now. Please try again later or contact DAXON PHARMA."
      }, 502);
    }

    // =====================================
    // 9. SUCCESS RESPONSE
    // =====================================

    return json({
      ok: true,
      message: "Thank you! Your enquiry has been submitted successfully."
    });

  } catch (error) {

    console.error(
      "Enquiry delivery error:",
      error
    );

    return json({
      ok: false,
      error: "Unable to deliver your enquiry. Please email daxonpharmaceuticals@gmail.com or call +91 94940 84733."
    }, 502);
  }
}
