// RPSC 1st Grade 2026 — Full Syllabus Data
// Based on paper frequency analysis (2011–2024)

const EXAM_DATE = '2026-05-31';
const SYLLABUS_COMPLETE_DATE = '2026-05-15';

const PAPER1_SUBJECTS = [
  {
    id: 'raj-bhugol',
    subject: 'राजस्थान का भूगोल',
    priority: 'high',
    avgQ: 11,
    color: '#e74c3c',
    topics: [
      { id: 'rb1', name: 'भौतिक विशेषताएँ', done: false, day: '28-29 Apr' },
      { id: 'rb2', name: 'जनसांख्यिकीय विशेषताएँ', done: false, day: '28-29 Apr' },
      { id: 'rb3', name: 'जल निकास (Rivers/Drainage)', done: false, day: '30 Apr' },
      { id: 'rb4', name: 'जलवायु', done: false, day: '30 Apr' },
      { id: 'rb5', name: 'कृषि', done: false, day: '30 Apr' },
      { id: 'rb6', name: 'खनिज सम्पदा', done: false, day: '1 May' },
      { id: 'rb7', name: 'पशुधन', done: false, day: '1 May' },
      { id: 'rb8', name: 'ऊर्जा संसाधन', done: false, day: '1 May' },
      { id: 'rb9', name: 'उद्योग', done: false, day: '1 May' },
      { id: 'rb10', name: 'यातायात', done: false, day: '1 May' },
      { id: 'rb11', name: 'पर्यटन', done: false, day: '1 May' },
      { id: 'rb12', name: 'स्थान, विस्तार, आकार', done: false, day: '1 May' },
      { id: 'rb13', name: 'प्राकृतिक वनस्पति व वन्य जीव', done: false, day: '1 May' },
    ]
  },
  {
    id: 'rajvyavastha',
    subject: 'भारतीय राजव्यवस्था',
    priority: 'high',
    avgQ: 9,
    color: '#8e44ad',
    topics: [
      { id: 'rv1', name: 'राष्ट्रपति', done: false, day: '2-3 May' },
      { id: 'rv2', name: 'संसद', done: false, day: '2-3 May' },
      { id: 'rv3', name: 'सर्वोच्च न्यायलय', done: false, day: '2-3 May' },
      { id: 'rv4', name: 'मंत्री परिषद', done: false, day: '2-3 May' },
      { id: 'rv5', name: 'भारतीय संविधान की विशेषताएँ', done: false, day: '2 May' },
      { id: 'rv6', name: 'प्रधानमंत्री', done: false, day: '3 May' },
      { id: 'rv7', name: 'चुनाव आयोग', done: false, day: '13 May' },
      { id: 'rv8', name: 'पंचायत व नगरपालिकाएं', done: false, day: '13 May' },
      { id: 'rv9', name: 'राष्ट्रीय आयोग (मानवाधिकार, महिला, बाल)', done: false, day: '13 May' },
      { id: 'rv10', name: 'संविधान सभा + 1935 अधिनियम', done: false, day: '2 May' },
    ]
  },
  {
    id: 'rte-nep',
    subject: 'RTE & NEP',
    priority: 'high',
    avgQ: 5,
    color: '#e67e22',
    topics: [
      { id: 'rte1', name: 'RTE 2009 — सम्पूर्ण', done: false, day: '4 May' },
      { id: 'rte2', name: 'NEP 2020 — स्कूली शिक्षा हेतु निहितार्थ', done: false, day: '4 May' },
    ]
  },
  {
    id: 'shaikshik-mano',
    subject: 'शैक्षिक मनोविज्ञान',
    priority: 'high',
    avgQ: 6,
    color: '#16a085',
    topics: [
      { id: 'sm1', name: 'किशोर अधिगमकर्ता का विकास', done: false, day: '4 May' },
      { id: 'sm2', name: 'अधिगम के दृष्टिकोण (व्यावहारिक, संज्ञानात्मक, रचनावादी)', done: false, day: '4 May' },
      { id: 'sm3', name: 'मानसिक स्वास्थ्य की अवधारणा', done: false, day: '4 May' },
      { id: 'sm4', name: 'भावनात्मक बुद्धिमत्ता (EI)', done: false, day: '4 May' },
      { id: 'sm5', name: 'शैक्षिक मनोविज्ञान की प्रकृति व निहितार्थ', done: false, day: '4 May' },
    ]
  },
  {
    id: 'vigyan',
    subject: 'सामान्य विज्ञान',
    priority: 'high',
    avgQ: 9,
    color: '#2980b9',
    topics: [
      { id: 'v1', name: 'बल व गति के नियम', done: false, day: '5-6 May' },
      { id: 'v2', name: 'कार्य व ऊर्जा', done: false, day: '5-6 May' },
      { id: 'v3', name: 'रासायनिक अभिक्रिया व समीकरण', done: false, day: '5-6 May' },
      { id: 'v4', name: 'विज्ञान व तकनीक में नवीन विकास', done: false, day: '5-6 May' },
      { id: 'v5', name: 'अणु-परमाणु', done: false, day: '7 May' },
      { id: 'v6', name: 'नियन्त्रण व समन्वय', done: false, day: '7 May' },
      { id: 'v7', name: 'प्राकृतिक संसाधनों का प्रबंधन', done: false, day: '7 May' },
      { id: 'v8', name: 'आनुवंशिकता व विकास', done: false, day: '7 May' },
      { id: 'v9', name: 'कार्बन व अपररूप', done: false, day: '7 May' },
      { id: 'v10', name: 'दैनिक जीवन में विज्ञान', done: false, day: '7 May' },
    ]
  },
  {
    id: 'itihas',
    subject: 'भारतीय इतिहास',
    priority: 'high',
    avgQ: 8,
    color: '#c0392b',
    topics: [
      { id: 'it1', name: 'गाँधी, नेहरु, पटेल, आंबेडकर', done: false, day: '8-9 May' },
      { id: 'it2', name: 'सामूहिक राष्ट्रवाद (1919-1942)', done: false, day: '8-9 May' },
      { id: 'it3', name: '19-20वीं सदी में सामाजिक-धार्मिक पुनर्जागरण', done: false, day: '8 May' },
      { id: 'it4', name: 'प्रमुख नेतृत्वकर्ता (सावरकर, भगत सिंह, सुभाष)', done: false, day: '9 May' },
      { id: 'it5', name: 'राष्ट्रवाद का विकास (1858-1919)', done: false, day: '8 May' },
      { id: 'it6', name: '1857 का स्वतन्त्रता संग्राम', done: false, day: '8 May' },
    ]
  },
  {
    id: 'raj-itihas',
    subject: 'राजस्थान का इतिहास',
    priority: 'medium',
    avgQ: 7,
    color: '#d35400',
    topics: [
      { id: 'ri1', name: '1857 की क्रांति (राजस्थान में)', done: false, day: '10 May' },
      { id: 'ri2', name: 'किसान व जनजातीय आन्दोलन', done: false, day: '10 May' },
      { id: 'ri3', name: 'राजस्थान का एकीकरण', done: false, day: '10 May' },
      { id: 'ri4', name: 'मेवाड़, रणथम्भौर, जालौर का दिल्ली से सम्बन्ध', done: false, day: '10 May' },
      { id: 'ri5', name: 'गुर्जर-प्रतिहार, अजमेर के चौहान', done: false, day: '10 May' },
      { id: 'ri6', name: 'राजनैतिक जागरण व प्रजामंडल आन्दोलन', done: false, day: '10 May' },
    ]
  },
  {
    id: 'samaj-dharm',
    subject: 'समाज व धर्म (राजस्थान)',
    priority: 'medium',
    avgQ: 6,
    color: '#27ae60',
    topics: [
      { id: 'sd1', name: 'स्थापत्य — मंदिर, किले व महल', done: false, day: '11 May' },
      { id: 'sd2', name: 'भाषा व साहित्य', done: false, day: '11 May' },
      { id: 'sd3', name: 'लोक देवी व देवता', done: false, day: '11 May' },
      { id: 'sd4', name: 'चित्रकला — विभिन्न शैलियाँ', done: false, day: '11 May' },
      { id: 'sd5', name: 'लोक नृत्य व संगीत', done: false, day: '11 May' },
      { id: 'sd6', name: 'मेले व महोत्सव, रीति-रिवाज', done: false, day: '11 May' },
    ]
  },
  {
    id: 'shaikshik-prabandhan',
    subject: 'शैक्षिक प्रबन्धन व राज. शैक्षिक परिदृश्य',
    priority: 'medium',
    avgQ: 5,
    color: '#7f8c8d',
    topics: [
      { id: 'sp1', name: 'SCERT, BSER, DIET, IASE, RSOS, RSTB', done: false, day: '12 May' },
      { id: 'sp2', name: 'शैक्षिक प्रबन्धन — अवधारणा, कार्य, सिद्धांत', done: false, day: '12 May' },
      { id: 'sp3', name: 'गुणवत्तापूर्ण शिक्षा के लिए राज्य की पहल', done: false, day: '12 May' },
      { id: 'sp4', name: 'TQM, शैक्षिक पर्यवेक्षण', done: false, day: '12 May' },
    ]
  },
  {
    id: 'maths-done',
    subject: '✅ गणित (पहले से मजबूत)',
    priority: 'done',
    avgQ: 7,
    color: '#1abc9c',
    topics: [
      { id: 'md1', name: 'प्राकृत/परिमेय/अपरिमेय संख्याएँ', done: true, day: '-' },
      { id: 'md2', name: 'बहुपद के शून्यक', done: true, day: '-' },
      { id: 'md3', name: 'दो चरो वाले रैखिक समीकरण', done: true, day: '-' },
      { id: 'md4', name: 'विभाजन एल्गोरिथम', done: true, day: '-' },
      { id: 'md5', name: 'घात-घातांक के नियम', done: true, day: '-' },
    ]
  },
  {
    id: 'mensuration-done',
    subject: '✅ क्षेत्रमिति (पहले से मजबूत)',
    priority: 'done',
    avgQ: 3,
    color: '#1abc9c',
    topics: [
      { id: 'men1', name: 'क्षेत्रमिति — सम्पूर्ण', done: true, day: '-' },
    ]
  },
  {
    id: 'hindi-done',
    subject: '✅ सामान्य हिंदी (पहले से मजबूत)',
    priority: 'done',
    avgQ: 5,
    color: '#1abc9c',
    topics: [
      { id: 'hi1', name: 'संधि, उपसर्ग-प्रत्यय', done: true, day: '-' },
      { id: 'hi2', name: 'अनेकार्थक, विलोम, शब्द शुद्धि', done: true, day: '-' },
      { id: 'hi3', name: 'अंग्रेजी पारिभाषिक शब्द', done: true, day: '-' },
    ]
  },
  {
    id: 'english-done',
    subject: '✅ General English (पहले से मजबूत)',
    priority: 'done',
    avgQ: 5,
    color: '#1abc9c',
    topics: [
      { id: 'en1', name: 'Tenses, Active/Passive, Direct/Indirect', done: true, day: '-' },
      { id: 'en2', name: 'Synonyms, Antonyms, Prepositions', done: true, day: '-' },
    ]
  },
  {
    id: 'stats-done',
    subject: '✅ सांख्यिकी (पहले से मजबूत)',
    priority: 'done',
    avgQ: 4,
    color: '#1abc9c',
    topics: [
      { id: 'st1', name: 'केन्द्रीय प्रवृत्ति — माध्य, माध्यक, बहुलक', done: true, day: '-' },
      { id: 'st2', name: 'आंकड़ों का ग्राफीय निरूपण', done: true, day: '-' },
    ]
  },
  {
    id: 'mental-done',
    subject: '✅ मानसिक अभियोग्यता (पहले से मजबूत)',
    priority: 'done',
    avgQ: 4,
    color: '#1abc9c',
    topics: [
      { id: 'ma1', name: 'श्रेणी पूर्तिकरण, कूट वाचन', done: true, day: '-' },
      { id: 'ma2', name: 'रक्त सम्बन्ध, तार्किक वेन आरेख', done: true, day: '-' },
    ]
  },
];

const PAPER2_SUBJECTS = [
  {
    id: 'accounting-done',
    subject: '✅ लेखांकन (पहले से complete)',
    priority: 'done',
    avgQ: 18,
    color: '#1abc9c',
    topics: [
      { id: 'ac1', name: 'लेखांकन प्रक्रिया — जर्नल, सहायक बहियाँ', done: true, day: '-' },
      { id: 'ac2', name: 'अंतिम खाते तैयार करना', done: true, day: '-' },
      { id: 'ac3', name: 'साझेदारी खाते (प्रवेश, सेवानिवृत्ति, मृत्यु, विघटन)', done: true, day: '-' },
      { id: 'ac4', name: 'कम्पनी खाते — शेयर, ऋणपत्र', done: true, day: '-' },
      { id: 'ac5', name: 'वित्तीय विवरणों का विश्लेषण', done: true, day: '-' },
      { id: 'ac6', name: 'तलपट, अशुद्धियों का सुधार', done: true, day: '-' },
      { id: 'ac7', name: 'लेखांकन में कम्प्यूटर का अनुप्रयोग', done: true, day: '-' },
    ]
  },
  {
    id: 'arthshastra',
    subject: 'अर्थशास्त्र',
    priority: 'high',
    avgQ: 28,
    color: '#e74c3c',
    topics: [
      { id: 'ar1', name: 'भारत का विदेशी व्यापार — मात्रा, संरचना, दिशा', done: false, day: '28-30 Apr' },
      { id: 'ar2', name: 'आर्थिक विकास — मुख्य मुद्दे व सरकारी नीतियाँ', done: false, day: '28-30 Apr' },
      { id: 'ar3', name: 'आर्थिक विकास — संधारणीय व ग्रामीण विकास', done: false, day: '28-30 Apr' },
      { id: 'ar4', name: 'बेरोजगारी — प्रकार, रुझान, नीतियाँ', done: false, day: '28-30 Apr' },
      { id: 'ar5', name: 'राष्ट्रीय आय — परिभाषा, मापन, वितरण', done: false, day: '1-2 May' },
      { id: 'ar6', name: 'मौद्रिक व राजकोषीय नीतियाँ', done: false, day: '1-2 May' },
      { id: 'ar7', name: 'भारतीय बैंकिंग — केन्द्रीय, वाणिज्यक, UPI, सुधार', done: false, day: '1-2 May' },
      { id: 'ar8', name: '1991 संकट व आर्थिक सुधार', done: false, day: '2 May' },
      { id: 'ar9', name: 'उदारीकरण, वैश्वीकरण, निजीकरण', done: false, day: '2 May' },
      { id: 'ar10', name: 'लोक वित्त — केन्द्रीय बजट, घाटा', done: false, day: '2 May' },
      { id: 'ar11', name: 'माँग विश्लेषण व पूर्वानुमान', done: false, day: '2 May' },
      { id: 'ar12', name: 'आर्थिक विकास — नव उपागम, HDI', done: false, day: '28 Apr' },
    ]
  },
  {
    id: 'business-studies',
    subject: 'व्यवसाय अध्ययन',
    priority: 'high',
    avgQ: 20,
    color: '#8e44ad',
    topics: [
      { id: 'bs1', name: 'भारतीय अनुबंध अधिनियम 1872 (धारा 1-36, 56)', done: false, day: '3-4 May' },
      { id: 'bs2', name: 'उपभोक्ता संरक्षण अधिनियम 2019', done: false, day: '3-4 May' },
      { id: 'bs3', name: 'व्यवसाय — अवधारणा, वर्गीकरण', done: false, day: '5 May' },
      { id: 'bs4', name: 'प्रबन्धन — अवधारणा, प्रकृति', done: false, day: '5 May' },
      { id: 'bs5', name: 'विपणन प्रबंधन के सिद्धांत', done: false, day: '5 May' },
      { id: 'bs6', name: 'विपणन — अर्थ, कार्य, विपणन मिश्रण', done: false, day: '5 May' },
      { id: 'bs7', name: 'उद्यमिता — अवधारणा, प्रकार, राजस्थान के उद्यमी', done: false, day: '6 May' },
      { id: 'bs8', name: 'मानव संसाधन प्रबंधन', done: false, day: '6 May' },
      { id: 'bs9', name: 'पूँजी बाजार — NSE, BSE, SEBI', done: false, day: '6 May' },
      { id: 'bs10', name: 'प्रबंध के कार्य — भर्ती, निर्देशन, नियन्त्रण', done: false, day: '5 May' },
      { id: 'bs11', name: 'आर्थिक पर्यावरण — अर्थ, कारक', done: false, day: '6 May' },
    ]
  },
  {
    id: 'sankhyiki',
    subject: 'सांख्यिकी (Paper-2)',
    priority: 'high',
    avgQ: 9,
    color: '#2980b9',
    topics: [
      { id: 'sk1', name: 'केन्द्रीय प्रवृत्ति, प्रसार का माप, सूचकांक संख्याएँ', done: false, day: '7-8 May' },
      { id: 'sk2', name: 'प्रायिकता — जोड़, गुणा, सशर्त नियम', done: false, day: '7-8 May' },
      { id: 'sk3', name: 'सैंपलिंग का सैद्धांतिक ढांचा', done: false, day: '8 May' },
    ]
  },
  {
    id: 'vitt-prabandhan',
    subject: 'वित्तीय प्रबंधन',
    priority: 'medium',
    avgQ: 8,
    color: '#16a085',
    topics: [
      { id: 'vp1', name: 'नकद प्रवाह विवरण', done: false, day: '9-10 May' },
      { id: 'vp2', name: 'अनुपात विश्लेषण — तरलता, Solvency, लाभप्रदता', done: false, day: '9-10 May' },
      { id: 'vp3', name: 'कार्यशील पूँजी प्रबंधन', done: false, day: '9 May' },
      { id: 'vp4', name: 'वित्तीय प्रबंधन — अर्थ, उद्देश्य, निर्णयन', done: false, day: '9 May' },
      { id: 'vp5', name: 'प्रबंधकीय लेखांकन — leverage, पूँजी की लागत', done: false, day: '10 May' },
    ]
  },
  {
    id: 'audit-lागत',
    subject: 'अंकेक्षण व लागत लेखांकन',
    priority: 'medium',
    avgQ: 5,
    color: '#d35400',
    topics: [
      { id: 'al1', name: 'अंकेक्षण — अर्थ, उद्देश्य, ऑडिट कार्यक्रम', done: false, day: '11 May' },
      { id: 'al2', name: 'लागत लेखांकन — अर्थ, लागत के अवयव', done: false, day: '11 May' },
      { id: 'al3', name: 'सीमान्त लागत व BEP विश्लेषण', done: false, day: '11 May' },
    ]
  },
  {
    id: 'ict-shiksha',
    subject: 'ICT व शिक्षा शास्त्र',
    priority: 'medium',
    avgQ: 7,
    color: '#7f8c8d',
    topics: [
      { id: 'ict1', name: 'डिजिटल लर्निंग व ICT की अवधारणा', done: false, day: '11 May' },
      { id: 'ict2', name: 'शिक्षण अधिगम व मूल्यांकन में प्रौद्योगिकी', done: false, day: '11 May' },
      { id: 'ict3', name: 'शिक्षण प्रतिमान — Advanced Organizer, Group Investigation', done: false, day: '12 May' },
      { id: 'ict4', name: 'सहयोगात्मक अधिगम, TLM तैयार करना', done: false, day: '12 May' },
    ]
  },
];

const DAILY_ROUTINE = [
  { time: '5:30 – 7:30 AM', task: 'Paper-1 — कठिन topic', icon: '🌅', color: '#e67e22' },
  { time: 'School hours', task: 'Teaching duty', icon: '🏫', color: '#7f8c8d' },
  { time: 'After school – 2.5h', task: 'Paper-2 नया topic', icon: '📗', color: '#27ae60' },
  { time: '1 घंटा', task: 'Paper-1 revision / topic', icon: '📘', color: '#2980b9' },
  { time: '30 min', task: 'Current Affairs MCQ (30 Qs)', icon: '📰', color: '#8e44ad' },
  { time: '1 घंटा', task: 'Walking (+ audio notes)', icon: '🚶', color: '#16a085' },
  { time: 'रात 1h', task: 'Quick revision + कल का plan', icon: '🌙', color: '#34495e' },
];

const TODAY_PLAN_DATA = {
  '2026-04-28': { p1: 'राज. भूगोल — भौतिक विशेषताएँ, जनसांख्यिकी', p2: 'अर्थशास्त्र — विदेशी व्यापार, आर्थिक विकास' },
  '2026-04-29': { p1: 'राज. भूगोल — जल निकास, जलवायु', p2: 'अर्थशास्त्र — बेरोजगारी, HDI' },
  '2026-04-30': { p1: 'राज. भूगोल — कृषि, खनिज, पशुधन', p2: 'अर्थशास्त्र — 1991 संकट, LPG' },
  '2026-05-01': { p1: 'राज. भूगोल — ऊर्जा, उद्योग, यातायात, पर्यटन', p2: 'अर्थशास्त्र — राष्ट्रीय आय, मौद्रिक नीति' },
  '2026-05-02': { p1: 'राजव्यवस्था — राष्ट्रपति, संविधान सभा', p2: 'अर्थशास्त्र — बैंकिंग, लोक वित्त' },
  '2026-05-03': { p1: 'राजव्यवस्था — संसद, सर्वोच्च न्यायलय, PM', p2: 'व्यवसाय — भारतीय अनुबंध अधिनियम' },
  '2026-05-04': { p1: 'RTE 2009 + NEP 2020 + शैक्षिक मनोविज्ञान', p2: 'व्यवसाय — उपभोक्ता संरक्षण, Business concepts' },
  '2026-05-05': { p1: 'विज्ञान — बल-गति, कार्य-ऊर्जा', p2: 'व्यवसाय — प्रबन्धन, विपणन' },
  '2026-05-06': { p1: 'विज्ञान — रासायनिक अभिक्रिया, विज्ञान-तकनीक', p2: 'व्यवसाय — उद्यमिता, HRM, पूँजी बाजार' },
  '2026-05-07': { p1: 'विज्ञान — अणु-परमाणु, नियन्त्रण, प्राकृतिक संसाधन', p2: 'सांख्यिकी — केन्द्रीय प्रवृत्ति, सूचकांक' },
  '2026-05-08': { p1: 'इतिहास — गाँधी, नेहरु, पटेल, सामूहिक राष्ट्रवाद', p2: 'सांख्यिकी — प्रायिकता, सैंपलिंग' },
  '2026-05-09': { p1: 'इतिहास — सावरकर, भगत सिंह, सुभाष, 1857', p2: 'वित्तीय प्रबंधन — नकद प्रवाह, अनुपात' },
  '2026-05-10': { p1: 'राज. इतिहास — 1857, किसान आन्दोलन, एकीकरण', p2: 'वित्तीय प्रबंधन — कार्यशील पूँजी, leverage' },
  '2026-05-11': { p1: 'समाज-धर्म — स्थापत्य, भाषा, लोक देवता, चित्रकला', p2: 'अंकेक्षण + लागत लेखांकन + ICT' },
  '2026-05-12': { p1: 'शैक्षिक प्रबन्धन — SCERT, DIET, राज. परिदृश्य', p2: 'ICT + शिक्षा शास्त्र' },
  '2026-05-13': { p1: 'राजव्यवस्था — चुनाव आयोग, पंचायत, राष्ट्रीय आयोग', p2: 'Full Paper-2 Revision' },
  '2026-05-14': { p1: 'Full Paper-1 Revision', p2: 'Mock Test — Paper-2' },
  '2026-05-15': { p1: 'Mock Test — Paper-1 (Target: 65+)', p2: 'Mock Test — Paper-2 (Target: 200+)' },
};
