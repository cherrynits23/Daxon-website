
// (()=>{const menu=document.getElementById("menuToggle"),links=document.getElementById("navLinks");if(menu&&links){menu.addEventListener("click",()=>{links.classList.toggle("active");menu.textContent=links.classList.contains("active")?"×":"☰"});links.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{links.classList.remove("active");menu.textContent="☰"}))}
// const reveal=document.querySelectorAll(".reveal,.reveal-left,.reveal-right,.image-reveal");if("IntersectionObserver"in window){const ob=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("visible",e.isIntersecting)),{threshold:.15,rootMargin:"0px 0px -35px 0px"});reveal.forEach(x=>ob.observe(x))}else reveal.forEach(x=>x.classList.add("visible"));
// const bottle=document.getElementById("bottleStage"),hero=document.querySelector(".hero");let queued=false;function update(){if(!bottle||!hero)return;const r=hero.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(hero.offsetHeight*.8))),m=innerWidth<=700,x=m?35:105,y=m?-45:-85,rot=m?10:17,s=1-p*(m?.17:.24);bottle.style.transform=`translate3d(${p*x}px,${p*y}px,0) scale(${m?.72:1}) rotate(${p*rot}deg) scale(${s})`;bottle.style.opacity=String(1-p*.92)}function req(){if(!queued){queued=true;requestAnimationFrame(()=>{update();queued=false})}}addEventListener("scroll",req,{passive:true});addEventListener("resize",req);update();
// const chatBtn=document.getElementById("chatButton"),chatWin=document.getElementById("chatWindow"),input=document.getElementById("chatInput"),send=document.getElementById("chatSend"),messages=document.getElementById("chatMessages");if(chatBtn&&chatWin)chatBtn.addEventListener("click",()=>chatWin.classList.toggle("open"));function msg(t,who="bot",err=false){if(!messages)return;const d=document.createElement("div");d.className="chat-message"+(err?" bot-error":"");d.textContent=t;if(who==="user"){d.style.marginLeft="auto";d.style.background="#E7F1FA";d.style.borderRadius="12px 12px 3px 12px"}messages.append(d);messages.scrollTop=messages.scrollHeight}
// async function ask(){const q=(input?.value||"").trim();if(!q||q.length>600)return;msg(q,"user");input.value="";const wait=document.createElement("div");wait.className="chat-message";wait.textContent="Please wait…";messages.append(wait);try{const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:q})}),d=await r.json();wait.remove();msg(d.reply||"Please contact DAXON PHARMA directly.", "bot",!r.ok)}catch{wait.remove();msg("The assistant is temporarily unavailable. Please contact +91 94940 84733 or daxonpharmaceuticals@gmail.com.","bot",true)}}if(send)send.addEventListener("click",ask);if(input)input.addEventListener("keydown",e=>{if(e.key==="Enter")ask()});
// const rec=window.DAXON_PRODUCTS||[],modal=document.getElementById("productModal"),close=document.getElementById("productModalClose");function show(id){const p=rec.find(x=>x.id===id);if(!p||!modal)return;document.getElementById("productModalTitle").textContent=p.name;document.getElementById("productModalSummary").textContent=p.card;const list=document.getElementById("productDetailList");list.replaceChildren();[["Composition",p.ingredient],["Dosage form",p.form],["Pack presentation",p.pack],["Category",p.schedule==="OTC"?"OTC product":p.schedule+" prescription medicine"]].forEach(([k,v])=>{const row=document.createElement("div");row.className="product-detail-row";const b=document.createElement("strong"),s=document.createElement("span");b.textContent=k;s.textContent=v;row.append(b,s);list.append(row)});modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";close?.focus()}function hide(){if(modal){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow=""}}document.querySelectorAll("[data-product-id]").forEach(c=>{c.addEventListener("click",()=>show(c.dataset.productId));c.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();show(c.dataset.productId)}})});close?.addEventListener("click",hide);modal?.addEventListener("click",e=>{if(e.target===modal)hide()});document.addEventListener("keydown",e=>{if(e.key==="Escape")hide()});
// const form=document.getElementById("enquiryForm");if(form)form.addEventListener("submit",async e=>{e.preventDefault();const status=document.getElementById("formMessage"),values=Object.fromEntries(new FormData(form).entries());status.textContent="Submitting your enquiry…";try{const r=await fetch("/api/enquiry",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(values)}),d=await r.json();if(!r.ok)throw Error(d.error||"Unable to submit enquiry.");status.textContent="Thank you. Your enquiry has been submitted.";form.reset()}catch(err){status.textContent=err.message||"Please email daxonpharmaceuticals@gmail.com or call +91 94940 84733."}});const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear()})();



(() => {
  "use strict";

  // ==========================================
  // 1. MOBILE NAVIGATION
  // ==========================================

  const menu = document.getElementById("menuToggle");
  const links = document.getElementById("navLinks");

  if (menu && links) {
    menu.addEventListener("click", () => {
      links.classList.toggle("active");

      menu.textContent = links.classList.contains("active")
        ? "×"
        : "☰";
    });

    links.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        links.classList.remove("active");
        menu.textContent = "☰";
      });
    });
  }


  // ==========================================
  // 2. SCROLL REVEAL ANIMATIONS
  // ==========================================

  const reveal = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .image-reveal"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle(
            "visible",
            entry.isIntersecting
          );
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    reveal.forEach((element) => observer.observe(element));
  } else {
    reveal.forEach((element) => {
      element.classList.add("visible");
    });
  }


  // ==========================================
  // 3. HERO BOTTLE ANIMATION
  // ==========================================

  const bottle = document.getElementById("bottleStage");
  const hero = document.querySelector(".hero");

  let queued = false;

  function updateBottle() {
    if (!bottle || !hero) return;

    const rect = hero.getBoundingClientRect();

    const progress = Math.min(
      1,
      Math.max(0, -rect.top / (hero.offsetHeight * 0.8))
    );

    const mobile = window.innerWidth <= 700;

    const x = mobile ? 35 : 105;
    const y = mobile ? -45 : -85;
    const rotation = mobile ? 10 : 17;

    const scale =
      1 - progress * (mobile ? 0.17 : 0.24);

    bottle.style.transform =
      `translate3d(${progress * x}px, ${progress * y}px, 0) ` +
      `scale(${mobile ? 0.72 : 1}) ` +
      `rotate(${progress * rotation}deg) ` +
      `scale(${scale})`;

    bottle.style.opacity = String(1 - progress * 0.92);
  }

  function requestBottleUpdate() {
    if (queued) return;

    queued = true;

    requestAnimationFrame(() => {
      updateBottle();
      queued = false;
    });
  }

  window.addEventListener("scroll", requestBottleUpdate, {
    passive: true
  });

  window.addEventListener("resize", requestBottleUpdate);

  updateBottle();


  // ==========================================
  // 4. CHATBOT
  // ==========================================

  const chatButton = document.getElementById("chatButton");
  const chatWindow = document.getElementById("chatWindow");
  const chatInput = document.getElementById("chatInput");
  const chatSend = document.getElementById("chatSend");
  const chatMessages = document.getElementById("chatMessages");

  if (chatButton && chatWindow) {
    chatButton.addEventListener("click", () => {
      chatWindow.classList.toggle("open");
    });
  }

  function addChatMessage(text, who = "bot", error = false) {
    if (!chatMessages) return;

    const div = document.createElement("div");

    div.className =
      "chat-message" + (error ? " bot-error" : "");

    div.textContent = text;

    if (who === "user") {
      div.style.marginLeft = "auto";
      div.style.background = "#E7F1FA";
      div.style.borderRadius = "12px 12px 3px 12px";
    }

    chatMessages.appendChild(div);

    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  async function askChatbot() {
    const question = (chatInput?.value || "").trim();

    if (!question || question.length > 600) return;

    addChatMessage(question, "user");

    chatInput.value = "";

    const waiting = document.createElement("div");

    waiting.className = "chat-message";
    waiting.textContent = "Please wait…";

    chatMessages?.appendChild(waiting);

    if (chatMessages) {
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    if (chatSend) chatSend.disabled = true;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: question
        })
      });

      const data = await response.json();

      waiting.remove();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to process your question."
        );
      }

      addChatMessage(
        data.reply || "Please contact DAXON PHARMA directly."
      );

    } catch (error) {
      waiting.remove();

      addChatMessage(
        "The assistant is temporarily unavailable. " +
        "Please contact +91 94940 84733 or " +
        "daxonpharmaceuticals@gmail.com.",
        "bot",
        true
      );

    } finally {
      if (chatSend) chatSend.disabled = false;
    }
  }

  if (chatSend) {
    chatSend.addEventListener("click", askChatbot);
  }

  if (chatInput) {
    chatInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        askChatbot();
      }
    });
  }


  // ==========================================
  // 5. PRODUCT DETAILS POPUP
  // ==========================================

  const products = window.DAXON_PRODUCTS || [];

  const modal = document.getElementById("productModal");

  const closeButton =
    document.getElementById("productModalClose");

  function showProduct(productId) {
    const product = products.find(
      (item) => item.id === productId
    );

    if (!product || !modal) return;

    const title =
      document.getElementById("productModalTitle");

    const summary =
      document.getElementById("productModalSummary");

    const detailList =
      document.getElementById("productDetailList");

    if (!title || !summary || !detailList) return;

    title.textContent = product.name || "";
    summary.textContent = product.card || "";

    detailList.replaceChildren();

    const details = [
      ["Composition", product.ingredient],
      ["Dosage form", product.form],
      ["Pack presentation", product.pack],
      [
        "Category",
        product.schedule === "OTC"
          ? "OTC product"
          : (product.schedule || "") + " prescription medicine"
      ]
    ];

    details.forEach(([key, value]) => {
      const row = document.createElement("div");

      row.className = "product-detail-row";

      const label = document.createElement("strong");
      const content = document.createElement("span");

      label.textContent = key;
      content.textContent = value || "Not specified";

      row.append(label, content);

      detailList.appendChild(row);
    });

    modal.classList.add("open");

    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    closeButton?.focus();
  }

  function hideProduct() {
    if (!modal) return;

    modal.classList.remove("open");

    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-product-id]").forEach((card) => {
    card.addEventListener("click", () => {
      showProduct(card.dataset.productId);
    });

    card.addEventListener("keydown", (event) => {
      if (
        event.key === "Enter" ||
        event.key === " "
      ) {
        event.preventDefault();

        showProduct(card.dataset.productId);
      }
    });
  });

  closeButton?.addEventListener("click", hideProduct);

  modal?.addEventListener("click", (event) => {
    if (event.target === modal) {
      hideProduct();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      hideProduct();
    }
  });


  // ==========================================
  // 6. BUSINESS ENQUIRY FORM (JSON)
  // ==========================================

  const enquiryForm = document.getElementById("enquiryForm");

  if (enquiryForm) {
    const status = document.getElementById("formMessage");
    const submitButton = enquiryForm.querySelector('button[type="submit"]');

    enquiryForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!enquiryForm.reportValidity()) return;
      const values = Object.fromEntries(new FormData(enquiryForm).entries());
      const originalText = submitButton?.textContent || "Submit Enquiry ↗";
      if (submitButton) { submitButton.disabled = true; submitButton.textContent = "Submitting..."; }
      if (status) { status.textContent = "Submitting your enquiry. Please wait..."; status.style.color = "#555"; }
      try {
        const response = await fetch("/api/enquiry", {
          method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values)
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || !result.ok) throw new Error(result.error || "Unable to submit enquiry. Please try again.");
        if (status) { status.textContent = result.message || "Thank you! Your enquiry has been submitted successfully."; status.style.color = "green"; }
        enquiryForm.reset();
      } catch (error) {
        console.error("DAXON PHARMA enquiry error:", error);
        if (status) { status.textContent = error.message || "Unable to submit enquiry. Please email daxonpharmaceuticals@gmail.com or call +91 94940 84733."; status.style.color = "red"; }
      } finally {
        if (submitButton) { submitButton.disabled = false; submitButton.textContent = originalText; }
      }
    });
  }

  // ==========================================
  // 7. CAREERS APPLICATION FORM (WITH RESUME)
  // ==========================================

  const careerForm = document.getElementById("careerForm");

  if (careerForm) {
    const status = document.getElementById("careerFormMessage");
    const submitButton = careerForm.querySelector('button[type="submit"]');
    const phoneInput = document.getElementById("careerPhone");

    phoneInput?.addEventListener("input", () => {
      phoneInput.value = phoneInput.value.replace(/\D/g, "").slice(0, 10);
    });

    careerForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!careerForm.reportValidity()) return;
      const file = document.getElementById("careerResume")?.files?.[0];
      if (!file) {
        if (status) { status.textContent = "Please attach your resume."; status.style.color = "red"; }
        return;
      }
      if (!/\.(pdf|doc|docx)$/i.test(file.name)) {
        if (status) { status.textContent = "Please upload your resume as a PDF, DOC or DOCX file."; status.style.color = "red"; }
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        if (status) { status.textContent = "Your resume must be 5 MB or smaller."; status.style.color = "red"; }
        return;
      }

      const originalText = submitButton?.textContent || "Submit Application ↗";
      if (submitButton) { submitButton.disabled = true; submitButton.textContent = "Sending Application..."; }
      if (status) { status.textContent = "Sending your application and resume. Please wait..."; status.style.color = "#555"; }
      try {
        const response = await fetch("/api/enquiry", { method: "POST", body: new FormData(careerForm) });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || !result.ok) throw new Error(result.error || "Unable to send your application. Please try again.");
        if (status) { status.textContent = result.message || "Thank you! Your application has been submitted successfully."; status.style.color = "green"; }
        careerForm.reset();
      } catch (error) {
        console.error("DAXON PHARMA career application error:", error);
        if (status) { status.textContent = error.message || "Unable to send your application. Please email daxonpharmaceuticals@gmail.com."; status.style.color = "red"; }
      } finally {
        if (submitButton) { submitButton.disabled = false; submitButton.textContent = originalText; }
      }
    });
  }


  // ==========================================
  // 7. AUTOMATIC COPYRIGHT YEAR
  // ==========================================

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

})();
