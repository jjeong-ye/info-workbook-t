
/* =========================================================
   피지컬 컴퓨팅 개편 UI
   - 큰 주제 안 A/B/C 접기·펼치기
   - 수행평가 구간은 제목 배너만 표시
   - 교사용은 학생 본문과 같은 위치에 수업 참고를 바로 표시
   ========================================================= */
(function(){
  const baseRenderLesson = renderLesson;
  const baseBuildHome = buildHome;

  function navigableLessons(){ return LESSONS.filter(l => !l.marker); }
  function getPrevNext(l){
    const list=navigableLessons(); const i=list.indexOf(l);
    return {prev:i>0?list[i-1]:null,next:i>=0&&i<list.length-1?list[i+1]:null};
  }

  buildHome = function(){
    let html='';
    Object.keys(AREAS).forEach(key=>{
      const area=AREAS[key]; const list=LESSONS.filter(l=>l.area===key);
      html += `<div class="area-group"><h2 class="area-title ${area.color}">${area.icon} ${area.name}</h2><p class="area-desc">${area.desc}</p><div class="cards">`;
      list.forEach(l=>{
        if(l.marker){
          html += `<div class="assessment-banner ${area.color}"><div class="assessment-kicker">📌 수행평가</div><h3>${l.title}</h3><p>${l.subtitle}</p></div>`;
          return;
        }
        html += `<div class="card ${area.color}" data-lesson="${l.id}"><div class="badge">${l.no} · ${area.short}${l.extension?' · 확장':''}</div><h3>${l.title}</h3><p>${l.subtitle}</p><div class="meta">${l.meta.time?`<span class="tag">${l.meta.time}</span>`:''}${l.meta.concepts?`<span class="tag">${l.meta.concepts}</span>`:''}</div></div>`;
      });
      html += `</div></div>`;
    });
    homeAreas.innerHTML=html;
  };

  renderLesson = function(id){
    const l=LESSONS.find(x=>x.id===id);
    if(!l || l.marker) return;
    if(!l.sections){ baseRenderLesson(id); return; }
    renderPhysicalTopic(l);
  };

  function renderTopicWrapup(l,c){
    if(!l.wrapup) return '';
    const holder=document.createElement('div');
    holder.innerHTML=l.wrapup;
    const wrap=holder.querySelector('.topic-wrapup');
    let body=l.wrapup;
    if(wrap){
      const first=wrap.firstElementChild;
      if(first && first.tagName==='B') first.remove();
      body=wrap.innerHTML;
    }
    return `<details class="topic-section topic-wrapup-section ${c}" data-section="wrapup">
      <summary><span class="section-letter">✓</span><span class="section-summary-text"><b>핵심 정리</b><small>이번 주제의 핵심 개념 다시 보기</small></span><span class="section-arrow">⌄</span></summary>
      <div class="section-body">${body}</div>
    </details>`;
  }

  function renderPhysicalTopic(l){
    const area=AREAS[l.area], c=area.color; currentLessonId=l.id;
    const {prev,next}=getPrevNext(l);
    const sectionHtml=l.sections.map((s,i)=>`<details class="topic-section ${c}" ${i===0?'open':''} data-section="${s.key}">
      <summary><span class="section-letter">${s.key}</span><span class="section-summary-text"><b>${s.title}</b><small>${s.subtitle||''}</small></span><span class="section-arrow">⌄</span></summary>
      <div class="section-body">${s.html||''}${s.teacher||''}</div>
    </details>`).join('');
    lessonEl.innerHTML=`<div class="lesson ${c} active">
      <div class="lesson-head ${c}"><div class="kicker">${area.icon} ${area.name}${l.extension?' · 확장':''} · 🧑‍🏫 교사용</div><h2>${l.no}. ${l.title}</h2><p class="lead-sub">${l.subtitle}</p><div class="chips">${l.meta.tool?`<span class="chip">🔧 ${l.meta.tool}</span>`:''}${l.meta.device?`<span class="chip">🖥 ${l.meta.device}</span>`:''}${l.meta.prereq?`<span class="chip">📌 선행: ${l.meta.prereq}</span>`:''}</div></div>
      ${sectionHtml}${renderTopicWrapup(l,c)}
      <div class="lesson-nav"><button ${prev?`data-lesson="${prev.id}"`:'disabled'}>← ${prev?prev.no:'이전'}</button><button ${next?`data-lesson="${next.id}"`:'data-home'}>${next?next.no+' →':'홈으로 →'}</button></div>
    </div>`;
    wireLesson();
    wirePhysicalQuizTone();
    showLesson();
    window.scrollTo({top:0,behavior:'smooth'});
  }

  function wirePhysicalQuizTone(){
    lessonEl.querySelectorAll('.quiz').forEach(quiz=>{
      const answer=parseInt(quiz.dataset.answer,10);
      const fb=quiz.querySelector('.feedback');
      quiz.querySelectorAll('.opt').forEach((opt,i)=>opt.addEventListener('click',()=>{
        if(fb) fb.textContent=(i===answer)?'정답입니다.':'다시 확인해 보세요. 표시된 정답과 개념을 비교해 보세요.';
      }));
    });
  }

  buildHome();
  const hid=(location.hash||'').replace('#','').trim(); const hit=LESSONS.find(l=>l.id===hid);
  if(hit && hit.sections) renderLesson(hid);
})();
