'use strict';

const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');

const applicationSource=fs.readFileSync(path.join(__dirname,'..','assets','app.js'),'utf8');

function loadRecommendationApi(search='',initialStorage={}){
  const elements=new Map();
  const storage=new Map(Object.entries(initialStorage));
  const getElement=(selector)=>{
    if(!elements.has(selector)){
      elements.set(selector,{
        addEventListener(){},
        setAttribute(){},
        classList:{toggle(){}},
        style:{},
        focus(){},
        textContent:'',
        innerHTML:'',
        hidden:false,
        disabled:false
      });
    }
    return elements.get(selector);
  };
  const context={
    console:{table(){}},
    document:{
      querySelectorAll:()=>[],
      querySelector:getElement,
      addEventListener(){},
      body:{classList:{add(){},remove(){}}}
    },
    localStorage:{
      getItem:(key)=>storage.has(key)?storage.get(key):null,
      setItem:(key,value)=>storage.set(key,value),
      removeItem:(key)=>storage.delete(key)
    },
    window:{location:{search},scrollTo(){}},
    URLSearchParams,
    Object,
    Array,
    Number,
    Math,
    String
  };
  vm.runInNewContext(`${applicationSource}\nglobalThis.recommendationTestApi={dimensions,jobs,styles,questions,scenarios,baseQuestions,storageKey,legacyStorageKeys,calculateResults,dimensionData,restoreProgress,renderQuestion,setAnswers(value){answers=value;},setCurrentIndex(value){currentIndex=value;},getAnswers(){return answers;},getCurrentIndex(){return currentIndex;}};`,context);
  return{...context.recommendationTestApi,storage,getElement,getNoticeHidden:()=>getElement('#storage-reset-notice').hidden};
}

function answersForProfile(api,profile,styleChoices=[0,1,2,3,4,5]){
  const answers={};
  const selectedCounts=Array(8).fill(0);
  for(const [questionIndex,question] of api.questions.entries()){
    const eligible=question.options
      .map((option)=>({option,dimension:option.dimension}))
      .sort((first,second)=>{
        const firstNeed=profile[first.dimension]/(selectedCounts[first.dimension]+1);
        const secondNeed=profile[second.dimension]/(selectedCounts[second.dimension]+1);
        return secondNeed-firstNeed||first.dimension-second.dimension;
      });
    const selected=eligible[0].option;
    answers[`q${questionIndex}`]=selected.id;
    selectedCounts[selected.dimension]++;
  }
  styleChoices.forEach((choice,index)=>{
    answers[`s${index}`]=`s${index}-a${choice}`;
  });
  api.setAnswers(answers);
  return api.calculateResults();
}

function profession(result,code){
  return result.scoredJobs.find((role)=>role.code===code);
}

test('40 pertanyaan minat dan 6 pertanyaan gaya kerja memiliki enam pilihan konkret',()=>{
  const api=loadRecommendationApi();
  assert.equal(api.questions.length,40);
  assert.equal(api.scenarios.length,6);
  assert.equal(api.baseQuestions.length,46);
  assert.deepEqual(Array.from(api.dimensions,(dimension)=>dimension.name),[
    'AI, Computer Vision & Teknologi Gambar',
    'NLP, Generative AI & Teknologi Bahasa',
    'Data Science, Data Engineering & Search',
    'Cybersecurity & Digital Forensics',
    'Networking, Cloud, IoT & Robotics',
    'Game, Multimedia, XR & UI/UX',
    'Software Development, Testing & Rekayasa Sistem',
    'Analisis Bisnis, Produk & Project Management'
  ]);
  assert.deepEqual(Array.from(api.styles,(style)=>style.label),[
    'Menganalisis','Merancang','Membangun','Mengamankan','Meneliti','Mengatur & memimpin'
  ]);
  for(const [index,question] of api.questions.entries()){
    assert.equal(question.options.length,6);
    assert.equal(new Set(question.options.map((option)=>option.dimension)).size,6);
    assert.ok(question.options.every((option)=>Number.isInteger(option.dimension)&&option.dimension>=0&&option.dimension<8));
    assert.ok(question.options.every((option)=>option.id.startsWith(`q${index}-d${option.dimension}`)));
    assert.ok(question.options.every((option)=>option.id&&option.text.length>35));
    assert.ok(question.options.every((option)=>!option.text.includes('${topic}')));
  }
  for(const question of api.scenarios){
    assert.equal(question.options.length,6);
    assert.ok(question.options.every((option)=>option.length>25));
  }
  for(const [scenarioIndex,question] of api.baseQuestions.slice(40).entries()){
    assert.ok(question.options.every((option,optionIndex)=>option.id===`s${scenarioIndex}-a${optionIndex}`&&option.style===api.styles[optionIndex].key));
  }
  assert.deepEqual(Array.from(api.baseQuestions,(question)=>question.id),[
    ...Array.from({length:40},(_,index)=>`q${index}`),
    ...Array.from({length:6},(_,index)=>`s${index}`)
  ]);
  assert.ok(api.baseQuestions.every((question)=>question.options.length===6));
  assert.ok(api.questions.every((question)=>!/(seberapa tertarik|seberapa suka|ingin mencoba|apakah kamu tertarik|pernah|pengalaman|mampu)/i.test(question.text)));
  assert.ok(!applicationSource.includes('Sangat Tidak Tertarik'));
  assert.ok(!applicationSource.includes('type:\'scale\''));
});

test('setiap dimensi muncul tepat 30 kali dan tidak ada ID pilihan ganda',()=>{
  const api=loadRecommendationApi();
  const appearances=Array(8).fill(0);
  const positionCounts=Array.from({length:8},()=>Array(6).fill(0));
  const optionIds=[];
  for(const question of api.questions){
    for(const [position,option] of question.options.entries()){
      appearances[option.dimension]++;
      positionCounts[option.dimension][position]++;
      optionIds.push(option.id);
    }
  }
  assert.deepEqual(appearances,[30,30,30,30,30,30,30,30]);
  assert.ok(positionCounts.every((positions)=>positions.every((count)=>count>0)));
  assert.equal(optionIds.length,240);
  assert.equal(new Set(optionIds).size,240);
  assert.ok(api.questions.some((question)=>question.options[0].dimension!==0));
  assert.ok(new Set(api.questions.map((question)=>question.options.map((option)=>option.dimension).join(','))).size>8);
});

test('tampilan minat dan gaya kerja sama-sama merender enam kartu aktivitas',()=>{
  const api=loadRecommendationApi();
  for(const [index,label,hint] of [
    [0,'PILIHAN MINAT BIDANG TI','Pilih satu aktivitas yang paling ingin kamu kerjakan dalam situasi ini.'],
    [40,'PREFERENSI GAYA KERJA','Pilih satu bagian pekerjaan yang paling sesuai dengan cara kerja yang kamu sukai.']
  ]){
    api.setCurrentIndex(index);
    api.renderQuestion();
    assert.equal(api.getElement('#question-dimension').textContent,label);
    assert.equal(api.getElement('#question-hint').textContent,hint);
    assert.equal((api.getElement('#answer-options').innerHTML.match(/class="answer-option/g)||[]).length,6);
  }
});

test('preferensi dibagi dengan rasio pilihan terhadap kesempatan dan jumlahnya 100%',()=>{
  const api=loadRecommendationApi();
  const result=answersForProfile(api,[70,80,55,65,75,65,65,50]);
  assert.equal(result.scoredJobs.length,48);
  assert.ok(result.scores.every((score)=>Number.isFinite(score)&&score>=0&&score<=100));
  assert.ok(Math.abs(result.scores.reduce((sum,score)=>sum+score,0)-100)<1e-9);
  assert.ok(result.rankedDimensions.every((dimension)=>dimension.opportunityCount===30));
  for(const role of result.scoredJobs){
    assert.equal(role.calculation.dimensionContributions.length,8);
    assert.ok(Math.abs(role.score-(role.calculation.interestScore*.88+role.calculation.styleScore*.12))<1e-9);
  }
});

test('jawaban yang dilewati tidak menambah kesempatan dimensi dan data valid dinormalisasi',()=>{
  const api=loadRecommendationApi();
  const firstQuestion=api.questions[0];
  api.setAnswers({q0:firstQuestion.options[0].id});
  const dimensions=api.dimensionData();
  const scored=dimensions.filter((dimension)=>dimension.score!==null);
  assert.equal(scored.length,6);
  assert.ok(dimensions.filter((dimension)=>dimension.opportunityCount===0).length===2);
  assert.ok(Math.abs(scored.reduce((sum,dimension)=>sum+dimension.score,0)-100)<1e-9);
  assert.ok(dimensions.some((dimension)=>!dimension.sufficient));
});

test('rasio pilihan terhadap kesempatan dipakai sebelum normalisasi relatif',()=>{
  const api=loadRecommendationApi();
  api.setAnswers({q0:'q0-d3',q1:'q1-d4'});
  const dimensions=api.dimensionData();
  assert.equal(dimensions[3].opportunityCount,2);
  assert.equal(dimensions[3].validCount,1);
  assert.equal(dimensions[3].preferenceRate,.5);
  assert.equal(dimensions[4].opportunityCount,2);
  assert.equal(dimensions[4].validCount,1);
  assert.equal(dimensions[4].preferenceRate,.5);
  assert.equal(dimensions[3].score,50);
  assert.equal(dimensions[4].score,50);
});

test('seluruh 48 profesi dan 88/12 tetap berfungsi pada enam profil berbeda',()=>{
  const api=loadRecommendationApi();
  assert.equal(api.jobs.length,48);
  assert.equal(new Set(api.jobs.map((role)=>role.code)).size,48);
  for(const role of api.jobs){
    assert.equal(role.weights.length,8,`${role.code} harus memiliki delapan bobot`);
    assert.ok(role.weights.every((weight)=>Number.isFinite(weight)&&weight>=0&&weight<=5));
    assert.ok(role.workStyles.length>0);
    assert.ok(role.workStyles.every((style)=>api.styles.some((option)=>option.key===style)));
  }
  const baseline=answersForProfile(api,[50,50,50,50,50,50,50,50]);
  const scenarios=[
    {profile:[90,95,50,50,50,50,60,50],styles:[0,0,0,0,0,0],codes:['A05','A06','A07']},
    {profile:[50,50,50,50,95,50,60,50],styles:[2,2,2,2,2,2],codes:['C01','C03','C05']},
    {profile:[50,50,50,95,70,50,60,50],styles:[3,3,3,3,3,3],codes:['B01','B02','B03']},
    {profile:[50,50,95,50,50,50,60,50],styles:[0,0,0,0,0,0],codes:['A12','A13','A14']},
    {profile:[50,50,50,50,50,50,95,50],styles:[2,2,2,2,2,2],codes:['E01','E02','E03']},
    {profile:[65,65,65,65,65,65,65,65],styles:[0,1,2,3,4,5],codes:['A05','C01','B01','A12','E01']}
  ];
  const topCodes=[];
  for(const scenario of scenarios){
    const result=answersForProfile(api,scenario.profile,scenario.styles);
    topCodes.push(result.scoredJobs[0].code);
    if(new Set(scenario.profile).size===1){
      assert.ok(Math.max(...result.scores)-Math.min(...result.scores)<1e-9);
      continue;
    }
    const focused=profession(result,scenario.codes[0]);
    assert.ok(focused.calculation.interestScore>profession(baseline,scenario.codes[0]).calculation.interestScore,`${scenario.codes[0]} skor minat tidak meningkat pada profil dominan`);
    assert.ok(result.scoredJobs.slice(0,8).some((role)=>scenario.codes.includes(role.code)));
  }
  assert.ok(new Set(topCodes).size>=4,`Ranking kurang berubah: ${topCodes.join(', ')}`);
  for(let index=1;index<baseline.scoredJobs.length;index++){
    const previous=baseline.scoredJobs[index-1];
    const current=baseline.scoredJobs[index];
    assert.ok(previous.score>current.score||(previous.score===current.score&&previous.code.localeCompare(current.code)<=0));
  }
});

test('format Likert lama dibuang, diberi pemberitahuan, dan tes baru memakai ID string',()=>{
  const api=loadRecommendationApi('',{'techcareer-finder-v2':JSON.stringify({answers:{q0:5}})});
  assert.equal(api.storage.has('techcareer-finder-v2'),false);
  assert.equal(api.getNoticeHidden(),false);
  assert.equal(Object.hasOwn(api.getAnswers(),'q0'),false);
  assert.equal(api.storageKey,'techcareer-finder-v3');
  const selected=api.questions[0].options[0];
  api.setAnswers({q0:selected.id});
  assert.equal(typeof api.getAnswers().q0,'string');
  assert.equal(api.getAnswers().q0,selected.id);
});

test('format localStorage baru dapat melanjutkan jawaban berdasarkan ID opsi',()=>{
  const savedAnswer='q0-d2';
  const api=loadRecommendationApi('',{'techcareer-finder-v3':JSON.stringify({
    answers:{q0:savedAnswer,q1:'invalid-choice'},
    currentQuestionId:'q1'
  })});
  assert.equal(api.getAnswers().q0,savedAnswer);
  assert.equal(Object.hasOwn(api.getAnswers(),'q1'),true);
  assert.equal(api.getAnswers().q1,null);
  assert.equal(api.getCurrentIndex(),1);
  assert.equal(api.getNoticeHidden(),true);
});
