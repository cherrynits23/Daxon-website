
import rag from "../../data/rag-data.json";

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store"
    }
  });

const low = (s) => String(s || "").toLowerCase();

function retrieve(message) {
  const q = low(message);
  const results = [];

  // Company information
  if (/company|daxon|about|address|location|phone|email|contact|mission|vision|cin/.test(q)) {
    results.push({
      type: "company",
      data: rag.company
    });
  }

  // Match individual products
  for (const p of rag.products) {
    const terms = [
      p.name,
      p.id,
      p.ingredient,
      p.name.replace(/\s+/g, "")
    ];

    if (terms.some(term => term && q.includes(low(term)))) {
      results.push({
        type: "product",
        data: {
          id: p.id,
          name: p.name,
          ingredient: p.ingredient,
          form: p.form,
          pack: p.pack,
          category: p.schedule === "OTC"
            ? "OTC product"
            : "Schedule H prescription medicine",
          type: p.type,
          card: p.card
        }
      });
    }
  }

  // General portfolio questions
  if (
    /products|portfolio|medicines|formulations|product range|all products/.test(q) &&
    !results.some(x => x.type === "product")
  ) {
    results.push({
      type: "portfolio",
      data: rag.products.map(p => ({
        name: p.name,
        ingredient: p.ingredient,
        form: p.form,
        category: p.schedule === "OTC"
          ? "OTC product"
          : "Schedule H prescription medicine"
      }))
    });
  }

  // Careers
  if (/career|job|medical representative/.test(q)) {
    results.push({
      type: "careers",
      data: rag.careers
    });
  }

  // Business enquiries
  if (/distributor|stockist|enquiry|partner/.test(q)) {
    results.push({
      type: "enquiries",
      data: rag.enquiries
    });
  }

  return results.slice(0, 7);
}

function fallback(ctx) {
  const product = ctx.find(x => x.type === "product");

  if (product) {
    const p = product.data;
    return `${p.name} contains ${p.ingredient}. It is supplied as ${p.form}, in ${p.pack}. It is classified as a ${p.category}. I can provide product information, but questions about its medical use or suitability should be discussed with a registered medical practitioner or pharmacist.`;
  }

  return "I'm temporarily unable to generate an AI response. Please try again shortly or contact DAXON PHARMA at daxonpharmaceuticals@gmail.com.";
}

export async function onRequestPost({ request, env }) {
  let body;

  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  const message = String(body.message || "").trim();

  if (!message || message.length > 600) {
    return json({
      error: "Enter a question of up to 600 characters."
    }, 400);
  }

  const ctx = retrieve(message);
  const safeFallback = fallback(ctx);

  // Never silently pretend Groq is working
  if (!env.GROQ_API_KEY) {
    console.error("GROQ_API_KEY is missing.");
    return json({
      reply: "The AI service is not configured yet. Please contact the website administrator.",
      mode: "missing-api-key"
    }, 503);
  }

  const system = `
You are the intelligent AI assistant for DAXON PHARMA.

Your job is to understand the visitor's actual question and answer it
naturally, accurately and conversationally.

IMPORTANT RULES:

1. Answer the specific question asked. Do not repeat the same product
   description for every question.

2. Use only the supplied retrieved information for DAXON PHARMA
   company and product facts.

3. If asked to explain a product, explain its composition,
   formulation, pack and regulatory category.

4. If asked why a product is used, distinguish general product
   information from individual medical advice. Do not prescribe
   or recommend treatment.

5. If asked why a product is better than competitors, explain that
   superiority cannot be established without comparative clinical
   evidence, quality documentation and pricing information.
   Never invent advantages or claim superiority.

6. Do not invent clinical studies, approvals, manufacturing
   certifications, efficacy claims, product indications or prices.

7. Never provide dosage, diagnosis, treatment recommendations,
   drug combinations, contraindication advice or personal medical
   advice. Refer these questions to a registered medical practitioner
   or pharmacist.

8. The supplied product indications and promotional taglines are
   draft material and must not be presented as approved medical claims.

9. If information is unavailable, clearly say so rather than guessing.

10. Be helpful, professional and concise. Answer in simple English.

11. Do not automatically repeat the product's full composition
    and pack details unless relevant to the question.
`;

  try {
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          // model: env.GROQ_MODEL || "llama-3.3-70b-versatile",
          model: env.GROQ_MODEL || "openai/gpt-oss-120b",
          temperature: 0.4,
          max_tokens: 450,
          messages: [
            {
              role: "system",
              content: system
            },
            {
              role: "user",
              content:
                `RETRIEVED COMPANY AND PRODUCT INFORMATION:\n` +
                `${JSON.stringify(ctx)}\n\n` +
                `VISITOR QUESTION:\n${message}`
            }
          ]
        })
      }
    );

    if (!response.ok) {
      const errorBody = await response.text();

      console.error(
        "Groq API error:",
        response.status,
        errorBody.slice(0, 1000)
      );

      return json({
        reply: "The AI service is temporarily unavailable. Please try again shortly.",
        mode: "groq-api-error",
        errorCode: response.status
      }, 502);
    }

    const result = await response.json();

    const answer = result.choices?.[0]?.message?.content?.trim();

    if (!answer) {
      console.error("Groq returned an empty response.");

      return json({
        reply: "I couldn't generate an answer just now. Please try again.",
        mode: "empty-groq-response"
      }, 502);
    }

    return json({
      reply: answer,
      mode: "groq-rag"
    });

  } catch (error) {
    console.error("Groq connection error:", error.message);

    return json({
      reply: "Unable to connect to the AI service right now. Please try again.",
      mode: "groq-connection-error"
    }, 502);
  }
}
// import rag from "../../data/rag-data.json";
// const json=(d,s=200)=>new Response(JSON.stringify(d),{status:s,headers:{"Content-Type":"application/json","Cache-Control":"no-store"}});
// const low=s=>String(s||"").toLowerCase();
// function retrieve(q){const c=[];if(/company|daxon|about|address|location|phone|email|contact|mission|vision|cin/.test(q))c.push({type:"company",data:rag.company});for(const p of rag.products){if([p.name,p.id,p.ingredient].some(v=>low(v)&&q.includes(low(v)))||/product|medicine|portfolio/.test(q))c.push({type:"product",data:{name:p.name,ingredient:p.ingredient,form:p.form,pack:p.pack,category:p.schedule==="OTC"?"OTC product":"Schedule H prescription medicine"}})}if(/career|job|medical representative/.test(q))c.push({type:"careers",data:rag.careers});if(/distributor|stockist|enquiry|partner/.test(q))c.push({type:"enquiries",data:rag.enquiries});return c.slice(0,7)}
// function fallback(q,ctx){if(/dose|dosage|how many|take|side effect|interaction|contraindication|pregnan|symptom|pain|treat|cure|diagnos|which medicine|should i use|recommend/.test(q))return "I can share general company and product information, but I can’t provide medical advice, recommend a medicine, or advise on dosage, interactions or treatment. Please consult a registered medical practitioner or pharmacist.";const ps=ctx.filter(x=>x.type==="product").map(x=>{let p=x.data;return `${p.name}: ${p.ingredient}; ${p.form}; pack: ${p.pack}; category: ${p.category}.`});if(ps.length)return ps.join(" ");if(/career|job|medical representative/.test(q))return `${rag.careers.role} opportunities are listed across ${rag.careers.locations.join(" and ")}. ${rag.careers.apply}`;if(/distributor|stockist|partner|enquiry/.test(q))return `For business enquiries, call ${rag.company.phone} or email ${rag.company.email}.`;if(/address|location|where/.test(q))return `Registered office: ${rag.company.registered_office}.`;return `${rag.company.name} (${rag.company.brand}) — ${rag.company.tagline}. Contact ${rag.company.phone} or ${rag.company.email}.`}
// export async function onRequestPost({request,env}){let b;try{b=await request.json()}catch{return json({error:"Invalid request."},400)}const m=String(b.message||"").trim();if(!m||m.length>600)return json({error:"Enter a question of up to 600 characters."},400);const q=low(m),ctx=retrieve(q),fb=fallback(q,ctx);if(!env.GROQ_API_KEY)return json({reply:fb,mode:"knowledge-fallback"});const system="You are DAXON PHARMA's public information assistant. Answer only from retrieved context. Never diagnose, triage, prescribe, recommend medicines, provide dosage or treatment advice, or advise drug combinations/switches/stopping. Refer medical questions to a registered medical practitioner or pharmacist. Product indications and marketing taglines are draft and not approved for public medical promotion; do not repeat them. Be concise.";try{const r=await fetch("https://api.groq.com/openai/v1/chat/completions",{method:"POST",headers:{"Authorization":`Bearer ${env.GROQ_API_KEY}`,"Content-Type":"application/json"},body:JSON.stringify({model:env.GROQ_MODEL||"llama-3.3-70b-versatile",temperature:.2,max_tokens:350,messages:[{role:"system",content:system},{role:"user",content:`Retrieved information: ${JSON.stringify(ctx)}\nQuestion: ${m}`} ]})});if(!r.ok)return json({reply:fb,mode:"knowledge-fallback"});const d=await r.json();return json({reply:d.choices?.[0]?.message?.content?.trim()||fb,mode:"groq-rag"})}catch{return json({reply:fb,mode:"knowledge-fallback"})}}


