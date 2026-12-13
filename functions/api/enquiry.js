
const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store"
    }
  });

export async function onRequestPost({ request, env }) {
  let d;

  try {
    d = await request.json();
  } catch {
    return json({ error: "Invalid form submission." }, 400);
  }

  // Honeypot spam protection
  if (d.website) {
    return json({ ok: true });
  }

  for (const k of ["name", "firm", "type", "city", "phone", "message"]) {
    d[k] = String(d[k] || "")
      .trim()
      .slice(0, k === "message" ? 2000 : 150);
  }

  if (!d.name || !d.type || !d.city || !d.phone) {
    return json({
      error: "Please complete all required fields."
    }, 400);
  }

  if (!/^[+0-9()\s-]{7,20}$/.test(d.phone)) {
    return json({
      error: "Please enter a valid contact number."
    }, 400);
  }

  if (!env.ENQUIRY_WEBHOOK_URL) {
    return json({
      error: "Email delivery is not configured. Please contact us by email or phone."
    }, 503);
  }

  try {
    const response = await fetch(env.ENQUIRY_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...d,
        source: "DAXON PHARMA website"
      })
    });

    if (!response.ok) {
      return json({
        error: "Unable to deliver enquiry. Please try again."
      }, 502);
    }

    return json({ ok: true });

  } catch (error) {
    return json({
      error: "Unable to deliver enquiry. Please try again."
    }, 502);
  }
}
// const json=(d,s=200)=>new Response(JSON.stringify(d),{status:s,headers:{"Content-Type":"application/json","Cache-Control":"no-store"}});
// export async function onRequestPost({request,env}){let d;try{d=await request.json()}catch{return json({error:"Invalid form submission."},400)}if(d.website)return json({ok:true});for(const k of ["name","firm","type","city","phone","message"])d[k]=String(d[k]||"").trim().slice(0,k==="message"?2000:150);if(!d.name||!d.type||!d.city||!d.phone)return json({error:"Please complete all required fields."},400);if(!/^[+0-9()\\-\\s]{7,20}$/.test(d.phone))return json({error:"Please enter a valid contact number."},400);if(!env.ENQUIRY_WEBHOOK_URL)return json({error:"Email delivery is not configured yet. Please email daxonpharmaceuticals@gmail.com or call +91 94940 84733."},503);try{const r=await fetch(env.ENQUIRY_WEBHOOK_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...d,source:"DAXON PHARMA website"})});if(!r.ok)return json({error:"Unable to deliver the enquiry right now. Please contact us by email or phone."},502);return json({ok:true})}catch{return json({error:"Unable to deliver the enquiry right now. Please contact us by email or phone."},502)}}
