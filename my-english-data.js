// 月亮妈妈 영어 100일 — 수업 내용 파일
// 새 수업을 추가할 때는 이 파일만 바꿔서 다시 올리면 됩니다.
window.LESSONS = [
  {
    day: 1,
    title: "인사하기",
    situation: "아침에 외국인을 만났을 때 인사하고 이름을 말해요.",
    words: [
      { en: "hello", pron: "헬로", ko: "안녕하세요", zh: "你好" },
      { en: "morning", pron: "모닝", ko: "아침", zh: "早上" },
      { en: "name", pron: "네임", ko: "이름", zh: "名字" },
      { en: "nice", pron: "나이스", ko: "좋은, 반가운", zh: "好的，愉快的" },
      { en: "meet", pron: "밋", ko: "만나다", zh: "见面" }
    ],
    sentences: [
      { en: "Good morning, how are you?", pron: "굿 모닝, 하우 아 유?", ko: "좋은 아침이에요, 잘 지내세요?", kind: "상태", parts: "X:Good morning|C:how|L:are|S:you" },
      { en: "I'm fine, thank you.", pron: "아임 파인, 땡큐.", ko: "잘 지내요, 고마워요.", kind: "상태", parts: "S:I|L:'m|C:fine|X:thank you" },
      { en: "My name is Luna.", pron: "마이 네임 이즈 루나.", ko: "제 이름은 루나예요.", kind: "상태", parts: "S:My name|L:is|C:Luna" }
    ],
    challenge: { en: "Nice to meet you, too.", pron: "나이스 투 밋 츄, 투.", ko: "저도 만나서 반가워요.", kind: "표현", parts: "X:Nice to meet you, too" },
    grammar: "<b>I'm = I am</b> (나는 ~이다). 말할 때는 거의 항상 줄여서 <b>I'm</b>(아임)이라고 해요. 중국어 '我是'와 비슷하지만, 영어는 '괜찮다(fine)' 같은 상태에도 am을 써요 → I'm fine.",
    dialogue: [
      { who: "A", en: "Good ___, how are you?", answer: "morning" },
      { who: "B", en: "I'm ___, thank you. And you?", answer: "fine" },
      { who: "A", en: "I'm good. My ___ is Tom.", answer: "name" },
      { who: "B", en: "My name is Luna.", answer: "" },
      { who: "A", en: "Nice to ___ you, Luna.", answer: "meet" },
      { who: "B", en: "Nice to meet you, ___.", answer: "too" }
    ],
    quizLabel: "오늘 확인 퀴즈",
    quiz: [
      { q: "'좋은 아침이에요'를 영어로?", a: "Good morning." },
      { q: "'잘 지내요, 고마워요'를 영어로?", a: "I'm fine, thank you." },
      { q: "'저도 만나서 반가워요'를 영어로?", a: "Nice to meet you, too." }
    ]
  },
  {
    day: 2,
    title: "어디서 왔는지 말하기",
    situation: "자기소개에서 고향과 사는 곳을 말해요.",
    words: [
      { en: "from", pron: "프롬", ko: "~에서 (온)", zh: "来自" },
      { en: "live", pron: "리브", ko: "살다", zh: "住，生活" },
      { en: "China", pron: "차이나", ko: "중국", zh: "中国" },
      { en: "now", pron: "나우", ko: "지금", zh: "现在" },
      { en: "year", pron: "이어", ko: "해, 년", zh: "年" }
    ],
    sentences: [
      { en: "Where are you from?", pron: "웨어 아 유 프롬?", ko: "어디서 오셨어요?", kind: "상태", parts: "C:Where|L:are|S:you|C:from" },
      { en: "I am from China.", pron: "아이 엠 프롬 차이나.", ko: "저는 중국에서 왔어요.", kind: "상태", parts: "S:I|L:am|C:from China" },
      { en: "I live in Seoul now.", pron: "아이 리브 인 서울 나우.", ko: "지금은 서울에 살아요.", kind: "행동", parts: "S:I|V:live|M:in Seoul|M:now" }
    ],
    challenge: { en: "I've lived in Korea for twenty years.", pron: "아이브 리브드 인 코리아 포 트웬티 이어즈.", ko: "한국에 산 지 20년 됐어요.", kind: "have + 과거분사", parts: "S:I|V:'ve lived|M:in Korea|M:for twenty years" },
    grammar: "<b>from</b> = 출신(어디에서 왔는지), <b>in</b> = 안에(어디에 있는지). 'from China'는 중국 출신, 'in Seoul'은 서울 안에 산다는 뜻이에요. 도전 문장의 <b>I've lived ... for 20 years</b>는 '과거부터 지금까지 쭉'이라는 뜻(통째로 외우기!).",
    dialogue: [
      { who: "A", en: "Where are you ___?", answer: "from" },
      { who: "B", en: "I am from ___.", answer: "China" },
      { who: "A", en: "Oh, nice! Do you ___ in Seoul?", answer: "live" },
      { who: "B", en: "Yes, I live in Seoul ___.", answer: "now" },
      { who: "A", en: "How long?", answer: "" },
      { who: "B", en: "I've lived in Korea for twenty ___.", answer: "years" }
    ],
    quizLabel: "Day 1 복습 퀴즈",
    quiz: [
      { q: "'잘 지내세요?'를 영어로?", a: "How are you?" },
      { q: "'제 이름은 루나예요'를 영어로?", a: "My name is Luna." },
      { q: "I'm은 무엇을 줄인 말?", a: "I am" }
    ]
  },
  {
    day: 3,
    title: "가족 소개하기",
    situation: "아이가 몇 명인지, 남편은 어느 나라 사람인지 말해요.",
    words: [
      { en: "daughter", pron: "도터", ko: "딸", zh: "女儿" },
      { en: "husband", pron: "허즈번드", ko: "남편", zh: "丈夫" },
      { en: "family", pron: "패밀리", ko: "가족", zh: "家庭" },
      { en: "three", pron: "쓰리", ko: "셋", zh: "三" },
      { en: "old", pron: "올드", ko: "나이가 ~인", zh: "（……）岁" }
    ],
    sentences: [
      { en: "I have three daughters.", pron: "아이 해브 쓰리 도터즈.", ko: "저는 딸이 셋 있어요.", kind: "행동", parts: "S:I|V:have|O:three daughters" },
      { en: "My husband is Korean.", pron: "마이 허즈번드 이즈 코리안.", ko: "남편은 한국 사람이에요.", kind: "상태", parts: "S:My husband|L:is|C:Korean" },
      { en: "She is seven years old.", pron: "쉬 이즈 세븐 이어즈 올드.", ko: "그 아이는 일곱 살이에요.", kind: "상태", parts: "S:She|L:is|C:seven years old" }
    ],
    challenge: { en: "My oldest daughter is in fifth grade.", pron: "마이 올디스트 도터 이즈 인 피프쓰 그레이드.", ko: "큰딸은 5학년이에요.", kind: "상태", parts: "S:My oldest daughter|L:is|C:in fifth grade" },
    grammar: "<b>have</b> = 가지고 있다 (중국어 '有'). 둘 이상이면 끝에 <b>-s</b>를 붙여요 → daughter<b>s</b>. 나이는 <b>숫자 + years old</b>로 말해요.",
    dialogue: [
      { who: "A", en: "Do you have kids?", answer: "" },
      { who: "B", en: "Yes, I have three ___.", answer: "daughters" },
      { who: "A", en: "Wow! How ___ are they?", answer: "old" },
      { who: "B", en: "Twelve, seven and five.", answer: "" },
      { who: "A", en: "Is your ___ Chinese, too?", answer: "husband" },
      { who: "B", en: "No, my husband ___ Korean.", answer: "is" }
    ],
    quizLabel: "Day 2 복습 퀴즈",
    quiz: [
      { q: "'어디서 오셨어요?'를 영어로?", a: "Where are you from?" },
      { q: "'지금은 서울에 살아요'를 영어로?", a: "I live in Seoul now." },
      { q: "출신을 말할 때 쓰는 단어: in / from ?", a: "from" }
    ]
  },
  {
    day: 4,
    title: "학교 선생님과 인사",
    situation: "아이 학교의 원어민 선생님께 인사하고 아이가 어떻게 지내는지 물어요.",
    words: [
      { en: "teacher", pron: "티처", ko: "선생님", zh: "老师" },
      { en: "class", pron: "클래스", ko: "수업, 반", zh: "课，班" },
      { en: "mom", pron: "맘", ko: "엄마", zh: "妈妈" },
      { en: "help", pron: "헬프", ko: "도움, 돕다", zh: "帮助" },
      { en: "doing", pron: "두잉", ko: "지내고 있는", zh: "（过得）怎么样" }
    ],
    sentences: [
      { en: "Hi, I'm Sora's mom.", pron: "하이, 아임 소라즈 맘.", ko: "안녕하세요, 소라 엄마예요.", kind: "상태", parts: "X:Hi|S:I|L:'m|C:Sora's mom" },
      { en: "How is she doing in class?", pron: "하우 이즈 쉬 두잉 인 클래스?", ko: "아이가 수업에서 어떻게 지내요?", kind: "상태 (하는 중)", parts: "M:How|A:is|S:she|V:doing|M:in class" },
      { en: "Thank you for your help.", pron: "땡큐 포 유어 헬프.", ko: "도와주셔서 감사해요.", kind: "표현", parts: "X:Thank you|M:for your help" }
    ],
    challenge: { en: "Please let me know if there's a problem.", pron: "플리즈 렛 미 노우 이프 데어즈 어 프라블럼.", ko: "문제가 있으면 알려주세요.", kind: "행동 (시키기) + 상태", parts: "X:Please|V:let|O:me|V:know|J:if|X:there|L:'s|S:a problem" },
    grammar: "<b>이름 + 's</b> = ~의. Sora's mom = 소라의 엄마 (실제로 말할 땐 우리 아이 이름으로 바꿔요). <b>How is she doing?</b>은 '요즘 어떻게 지내요?'라는 자주 쓰는 통문장이에요.",
    dialogue: [
      { who: "B", en: "Hi, I'm Sora's ___.", answer: "mom" },
      { who: "A", en: "Oh, hello! I'm her English ___.", answer: "teacher" },
      { who: "B", en: "How is she doing in ___?", answer: "class" },
      { who: "A", en: "She's doing great. She talks a lot!", answer: "" },
      { who: "B", en: "Thank you for your ___.", answer: "help" },
      { who: "A", en: "You're welcome. See you!", answer: "" }
    ],
    quizLabel: "Day 3 복습 퀴즈",
    quiz: [
      { q: "'저는 딸이 셋 있어요'를 영어로?", a: "I have three daughters." },
      { q: "'남편은 한국 사람이에요'를 영어로?", a: "My husband is Korean." },
      { q: "'그 아이는 일곱 살이에요'를 영어로?", a: "She is seven years old." }
    ]
  },
  {
    day: 5,
    title: "아이 사정 알리기",
    situation: "아이가 아프거나 늦을 때 선생님께 알려요.",
    words: [
      { en: "sick", pron: "씩", ko: "아픈", zh: "生病" },
      { en: "late", pron: "레이트", ko: "늦은", zh: "迟到，晚" },
      { en: "early", pron: "얼리", ko: "일찍", zh: "早" },
      { en: "pick up", pron: "픽 업", ko: "(아이를) 데리러 가다", zh: "接（孩子）" },
      { en: "fever", pron: "피버", ko: "열", zh: "发烧" }
    ],
    sentences: [
      { en: "She is sick today.", pron: "쉬 이즈 씩 투데이.", ko: "아이가 오늘 아파요.", kind: "상태", parts: "S:She|L:is|C:sick|M:today" },
      { en: "She will be late today.", pron: "쉬 윌 비 레이트 투데이.", ko: "아이가 오늘 늦을 거예요.", kind: "상태", parts: "S:She|A:will|L:be|C:late|M:today" },
      { en: "I'll pick her up early.", pron: "아일 픽 허 럽 얼리.", ko: "제가 일찍 데리러 갈게요.", kind: "행동", parts: "S:I|A:'ll|V:pick|O:her|V:up|M:early" }
    ],
    challenge: { en: "She has a fever, so she'll stay home.", pron: "쉬 해즈 어 피버, 쏘 쉴 스테이 홈.", ko: "열이 있어서 집에 있을 거예요.", kind: "행동", parts: "S:She|V:has|O:a fever|J:so|S:she|A:'ll|V:stay|M:home" },
    grammar: "<b>will</b> = ~할 거예요(미래, 중국어 '会/要'). I will → <b>I'll</b>(아일), she will → <b>she'll</b>(쉴)로 줄여 말해요. pick up 사이에 사람을 넣어요 → pick <b>her</b> up.",
    dialogue: [
      { who: "B", en: "Good morning. Sora is ___ today.", answer: "sick" },
      { who: "A", en: "Oh no! What's wrong?", answer: "" },
      { who: "B", en: "She has a ___.", answer: "fever" },
      { who: "A", en: "I'm sorry. Will she come tomorrow?", answer: "" },
      { who: "B", en: "Yes, but she ___ be late.", answer: "will" },
      { who: "A", en: "That's okay. Thank you for telling me.", answer: "" }
    ],
    quizLabel: "Day 4 복습 퀴즈",
    quiz: [
      { q: "'아이가 수업에서 어떻게 지내요?'를 영어로?", a: "How is she doing in class?" },
      { q: "'도와주셔서 감사해요'를 영어로?", a: "Thank you for your help." },
      { q: "'문제가 있으면 알려주세요'를 영어로?", a: "Please let me know if there's a problem." }
    ]
  },
  {
    day: 6,
    title: "카페에서 주문하기",
    situation: "카페에서 음료를 주문하고 크기, 포장 여부를 말해요.",
    words: [
      { en: "iced", pron: "아이스트", ko: "차가운(얼음 넣은)", zh: "冰的" },
      { en: "hot", pron: "핫", ko: "뜨거운", zh: "热的" },
      { en: "small", pron: "스몰", ko: "작은", zh: "小的" },
      { en: "take", pron: "테이크", ko: "가져가다", zh: "拿，带走" },
      { en: "please", pron: "플리즈", ko: "~주세요", zh: "请" }
    ],
    sentences: [
      { en: "Can I get an iced latte?", pron: "캔 아이 겟 언 아이스트 라테이?", ko: "아이스 라테 한 잔 주시겠어요?", kind: "행동", parts: "A:Can|S:I|V:get|O:an iced latte" },
      { en: "A small one, please.", pron: "어 스몰 원, 플리즈.", ko: "작은 걸로 주세요.", kind: "표현", parts: "O:A small one|X:please" },
      { en: "I'll take it to go.", pron: "아일 테이킷 투 고.", ko: "포장해 갈게요.", kind: "행동", parts: "S:I|A:'ll|V:take|O:it|M:to go" }
    ],
    challenge: { en: "Could I have it with oat milk?", pron: "쿠다이 해빗 위드 오트 밀크?", ko: "오트 우유로 해주실 수 있어요?", kind: "행동", parts: "A:Could|S:I|V:have|O:it|M:with oat milk" },
    grammar: "<b>Can I get ~?</b> = ~ 주실래요? 주문할 때 제일 많이 쓰는 틀이에요. 더 공손하게 말하고 싶으면 <b>Could I have ~?</b>. 매장에서 먹을 땐 <b>For here</b>, 포장은 <b>To go</b>.",
    dialogue: [
      { who: "A", en: "Hi, what can I get for you?", answer: "" },
      { who: "B", en: "___ I get an iced latte?", answer: "Can" },
      { who: "A", en: "Sure. What size?", answer: "" },
      { who: "B", en: "A ___ one, please.", answer: "small" },
      { who: "A", en: "For here or to go?", answer: "" },
      { who: "B", en: "I'll take it to ___.", answer: "go" }
    ],
    quizLabel: "Day 5 복습 퀴즈",
    quiz: [
      { q: "'아이가 오늘 아파요'를 영어로?", a: "She is sick today." },
      { q: "'제가 일찍 데리러 갈게요'를 영어로?", a: "I'll pick her up early." },
      { q: "she will을 줄이면?", a: "she'll (쉴)" }
    ]
  },
  {
    day: 7,
    title: "식당에서",
    situation: "식당에서 자리를 부탁하고, 맵기를 묻고, 계산해요.",
    words: [
      { en: "table", pron: "테이블", ko: "테이블, 자리", zh: "桌子，座位" },
      { en: "dish", pron: "디쉬", ko: "요리", zh: "菜" },
      { en: "spicy", pron: "스파이시", ko: "매운", zh: "辣的" },
      { en: "water", pron: "워러", ko: "물", zh: "水" },
      { en: "check", pron: "첵", ko: "계산서", zh: "账单，买单" }
    ],
    sentences: [
      { en: "A table for four, please.", pron: "어 테이블 포 포, 플리즈.", ko: "네 명 자리 부탁해요.", kind: "표현", parts: "O:A table for four|X:please" },
      { en: "Is this dish spicy?", pron: "이즈 디스 디쉬 스파이시?", ko: "이 요리 매워요?", kind: "상태", parts: "L:Is|S:this dish|C:spicy" },
      { en: "Can we get the check?", pron: "캔 위 겟 더 첵?", ko: "계산서 주시겠어요?", kind: "행동", parts: "A:Can|S:we|V:get|O:the check" }
    ],
    challenge: { en: "Could you make it less spicy for my kids?", pron: "쿠쥬 메이킷 레스 스파이시 포 마이 키즈?", ko: "아이들 먹게 덜 맵게 해주실 수 있나요?", kind: "행동", parts: "A:Could|S:you|V:make|O:it|C:less spicy|M:for my kids" },
    grammar: "질문 만들기: <b>be동사(is)를 맨 앞으로</b>. This dish is spicy.(맵다) → <b>Is</b> this dish spicy?(맵나요?) 중국어처럼 끝에 '吗'를 붙이는 대신 순서를 바꿔요.",
    dialogue: [
      { who: "B", en: "Hi, a ___ for four, please.", answer: "table" },
      { who: "A", en: "This way, please.", answer: "" },
      { who: "B", en: "Is this dish ___?", answer: "spicy" },
      { who: "A", en: "Yes, a little.", answer: "" },
      { who: "B", en: "Can we have some ___, too?", answer: "water" },
      { who: "B", en: "(식사 후) Can we get the ___?", answer: "check" }
    ],
    quizLabel: "Day 6 복습 퀴즈",
    quiz: [
      { q: "'아이스 라테 한 잔 주시겠어요?'를 영어로?", a: "Can I get an iced latte?" },
      { q: "'포장해 갈게요'를 영어로?", a: "I'll take it to go." },
      { q: "매장에서 먹을 때는? (For here / To go)", a: "For here" }
    ]
  },
  {
    day: 8,
    title: "길 묻기",
    situation: "여행지에서 지하철역이나 화장실이 어디 있는지 물어요.",
    words: [
      { en: "where", pron: "웨어", ko: "어디", zh: "哪里" },
      { en: "station", pron: "스테이션", ko: "역", zh: "车站" },
      { en: "near", pron: "니어", ko: "가까이", zh: "附近" },
      { en: "far", pron: "파", ko: "먼", zh: "远" },
      { en: "restroom", pron: "레스트룸", ko: "화장실", zh: "洗手间" }
    ],
    sentences: [
      { en: "Where is the subway station?", pron: "웨어 이즈 더 서브웨이 스테이션?", ko: "지하철역이 어디예요?", kind: "상태", parts: "C:Where|L:is|S:the subway station" },
      { en: "Is it far from here?", pron: "이즈 잇 파 프롬 히어?", ko: "여기서 멀어요?", kind: "상태", parts: "L:Is|S:it|C:far|M:from here" },
      { en: "How do I get there?", pron: "하우 두 아이 겟 데어?", ko: "거기 어떻게 가요?", kind: "행동", parts: "M:How|A:do|S:I|V:get|M:there" }
    ],
    challenge: { en: "Excuse me, is there a restroom near here?", pron: "익스큐즈 미, 이즈 데어 러 레스트룸 니어 히어?", ko: "실례지만 이 근처에 화장실 있나요?", kind: "상태", parts: "X:Excuse me|L:is|X:there|S:a restroom|M:near here" },
    grammar: "<b>Is there ~?</b> = ~가 있나요? (중국어 '有……吗?'). 물건이나 장소가 '있는지' 물을 때 써요. <b>Excuse me</b>로 시작하면 모르는 사람에게도 공손해요.",
    dialogue: [
      { who: "B", en: "___ me. Where is the subway station?", answer: "Excuse" },
      { who: "A", en: "It's on Main Street.", answer: "" },
      { who: "B", en: "Is it ___ from here?", answer: "far" },
      { who: "A", en: "No, it's very ___.", answer: "near" },
      { who: "B", en: "How do I get ___?", answer: "there" },
      { who: "A", en: "Just walk that way.", answer: "" }
    ],
    quizLabel: "Day 7 복습 퀴즈",
    quiz: [
      { q: "'네 명 자리 부탁해요'를 영어로?", a: "A table for four, please." },
      { q: "'이 요리 매워요?'를 영어로?", a: "Is this dish spicy?" },
      { q: "'계산서 주시겠어요?'를 영어로?", a: "Can we get the check?" }
    ]
  },
  {
    day: 9,
    title: "길 알려주기",
    situation: "길을 묻는 외국인 손님에게 방향을 알려줘요.",
    words: [
      { en: "straight", pron: "스트레이트", ko: "곧장", zh: "直走" },
      { en: "left", pron: "레프트", ko: "왼쪽", zh: "左边" },
      { en: "right", pron: "라이트", ko: "오른쪽", zh: "右边" },
      { en: "corner", pron: "코너", ko: "모퉁이", zh: "拐角" },
      { en: "minute", pron: "미닛", ko: "분", zh: "分钟" }
    ],
    sentences: [
      { en: "Go straight for two blocks.", pron: "고 스트레이트 포 투 블락스.", ko: "두 블록 직진하세요.", kind: "행동 (시키기)", parts: "V:Go|M:straight|M:for two blocks" },
      { en: "Turn left at the corner.", pron: "턴 레프트 앳 더 코너.", ko: "모퉁이에서 왼쪽으로 도세요.", kind: "행동 (시키기)", parts: "V:Turn|M:left|M:at the corner" },
      { en: "It takes five minutes on foot.", pron: "잇 테익스 파이브 미닛츠 온 풋.", ko: "걸어서 5분 걸려요.", kind: "행동", parts: "S:It|V:takes|O:five minutes|M:on foot" }
    ],
    challenge: { en: "I'm going that way, I'll show you.", pron: "아임 고잉 댓 웨이, 아일 쇼 유.", ko: "저도 그쪽으로 가요, 안내해 드릴게요.", kind: "상태 (하는 중) + 행동", parts: "S:I|V:'m going|M:that way|S:I|A:'ll|V:show|O:you" },
    grammar: "길 안내는 <b>동사로 바로 시작</b>해요(명령문). <b>Go</b> straight / <b>Turn</b> left. 주어(You)를 빼도 무례하지 않아요. 걸어서 = <b>on foot</b>.",
    dialogue: [
      { who: "A", en: "Excuse me, where is the palace?", answer: "" },
      { who: "B", en: "Go ___ for two blocks.", answer: "straight" },
      { who: "A", en: "Two blocks. Then?", answer: "" },
      { who: "B", en: "Turn ___ at the corner.", answer: "left" },
      { who: "A", en: "Is it far?", answer: "" },
      { who: "B", en: "It takes five ___ on foot.", answer: "minutes" }
    ],
    quizLabel: "Day 8 복습 퀴즈",
    quiz: [
      { q: "'지하철역이 어디예요?'를 영어로?", a: "Where is the subway station?" },
      { q: "'거기 어떻게 가요?'를 영어로?", a: "How do I get there?" },
      { q: "'이 근처에 화장실 있나요?'를 영어로?", a: "Is there a restroom near here?" }
    ]
  },
  {
    day: 10,
    title: "나의 일상 말하기 (말하기 시험 맛보기)",
    situation: "말하기 시험의 단골 질문 '주말에 뭐 해요?'에 3문장으로 답해요.",
    words: [
      { en: "weekend", pron: "위켄드", ko: "주말", zh: "周末" },
      { en: "usually", pron: "유주얼리", ko: "보통", zh: "通常" },
      { en: "cook", pron: "쿡", ko: "요리하다", zh: "做饭" },
      { en: "like", pron: "라이크", ko: "좋아하다", zh: "喜欢" },
      { en: "park", pron: "파크", ko: "공원", zh: "公园" }
    ],
    sentences: [
      { en: "I usually cook at home.", pron: "아이 유주얼리 쿡 앳 홈.", ko: "저는 보통 집에서 요리해요.", kind: "행동", parts: "S:I|M:usually|V:cook|M:at home" },
      { en: "We go out on weekends.", pron: "위 고 아웃 온 위켄즈.", ko: "주말에는 밖에 나가요.", kind: "행동", parts: "S:We|V:go out|M:on weekends" },
      { en: "I like going to the park.", pron: "아이 라이크 고잉 투 더 파크.", ko: "공원 가는 걸 좋아해요.", kind: "행동", parts: "S:I|V:like|O:going to the park" }
    ],
    challenge: { en: "Let me tell you about my weekend.", pron: "렛 미 텔 유 어바웃 마이 위켄드.", ko: "제 주말에 대해 말씀드릴게요.", kind: "행동 (시키기)", parts: "V:Let|O:me|V:tell|O:you|M:about my weekend" },
    grammar: "<b>usually(보통)</b>는 동사 <b>앞</b>에 넣어요 → I <b>usually</b> cook. 말하기 시험은 '첫 문장 + 이유/예시 + 느낌' 3단계면 충분해요. 오늘 문장 3개를 이어 말하면 바로 답변 하나가 완성돼요!",
    dialogue: [
      { who: "A", en: "What do you do on ___?", answer: "weekends" },
      { who: "B", en: "Let me tell you about my weekend.", answer: "" },
      { who: "B", en: "I ___ cook at home in the morning.", answer: "usually" },
      { who: "B", en: "In the afternoon, we go ___.", answer: "out" },
      { who: "B", en: "I like going to the ___ with my kids.", answer: "park" },
      { who: "A", en: "That sounds nice!", answer: "" }
    ],
    quizLabel: "Day 1~9 총복습 퀴즈",
    quiz: [
      { q: "'두 블록 직진하세요'를 영어로?", a: "Go straight for two blocks." },
      { q: "'모퉁이에서 왼쪽으로 도세요'를 영어로?", a: "Turn left at the corner." },
      { q: "(Day 2) '저는 중국에서 왔어요'를 영어로?", a: "I am from China." },
      { q: "(Day 5) '아이가 오늘 늦을 거예요'를 영어로?", a: "She will be late today." },
      { q: "(Day 6) '작은 걸로 주세요'를 영어로?", a: "A small one, please." }
    ]
  },
  {
    day: 11,
    title: "상태 말하기 ① 기분·몸 상태",
    situation: "누가 '괜찮아요?' 하고 물을 때 지금 내 상태를 말해요.",
    words: [
      { en: "tired", pron: "타이어드", ko: "피곤한", zh: "累" },
      { en: "hungry", pron: "헝그리", ko: "배고픈", zh: "饿" },
      { en: "busy", pron: "비지", ko: "바쁜", zh: "忙" },
      { en: "happy", pron: "해피", ko: "행복한, 기쁜", zh: "开心" },
      { en: "a little", pron: "어 리틀", ko: "조금", zh: "一点儿" }
    ],
    sentences: [
      { en: "I'm a little tired today.", pron: "아임 어 리틀 타이어드 투데이.", ko: "오늘 조금 피곤해요.", kind: "상태", parts: "S:I|L:'m|C:a little tired|M:today" },
      { en: "She is very hungry now.", pron: "쉬 이즈 베리 헝그리 나우.", ko: "아이가 지금 아주 배고파요.", kind: "상태", parts: "S:She|L:is|C:very hungry|M:now" },
      { en: "We are busy this week.", pron: "위 아 비지 디스 위크.", ko: "우리는 이번 주에 바빠요.", kind: "상태", parts: "S:We|L:are|C:busy|M:this week" }
    ],
    challenge: { en: "I'm tired, but I'm happy.", pron: "아임 타이어드, 벗 아임 해피.", ko: "피곤하지만 행복해요.", kind: "상태", parts: "S:I|L:'m|C:tired|J:but|S:I|L:'m|C:happy" },
    grammar: "영어로 말하기 전에 먼저 하나만 골라요: <b>상태</b>인가, <b>행동</b>인가? 상태는 <b>am / are / is</b>를 써요. <b>I am</b> · <b>You/We/They are</b> · <b>He/She is</b>. 그 뒤에 기분·상태 말을 붙이면 끝! 중국어 '我很累'에는 是가 없지만, 영어는 <b>am이 꼭 필요</b>해요 → I tired ❌ / I<b>'m</b> tired ⭕",
    dialogue: [
      { who: "A", en: "You look tired. Are you okay?", answer: "" },
      { who: "B", en: "I'm a little ___ today.", answer: "tired" },
      { who: "A", en: "Are you ___ this week?", answer: "busy" },
      { who: "B", en: "Yes, we ___ very busy.", answer: "are" },
      { who: "A", en: "Let's have lunch. Are you ___?", answer: "hungry" },
      { who: "B", en: "Yes! I'm ___ now.", answer: "happy" }
    ],
    quizLabel: "Day 10 복습 퀴즈",
    quiz: [
      { q: "'저는 보통 집에서 요리해요'를 영어로?", a: "I usually cook at home." },
      { q: "'주말에는 밖에 나가요'를 영어로?", a: "We go out on weekends." },
      { q: "usually는 동사 앞에 넣을까요, 뒤에 넣을까요?", a: "앞 (I usually cook.)" }
    ]
  },
  {
    day: 12,
    title: "상태 말하기 ② 누구인지 말하기",
    situation: "나와 아이, 이웃이 어떤 사람인지 소개해요.",
    words: [
      { en: "mom", pron: "맘", ko: "엄마", zh: "妈妈" },
      { en: "student", pron: "스튜던트", ko: "학생", zh: "学生" },
      { en: "friend", pron: "프렌드", ko: "친구", zh: "朋友" },
      { en: "neighbor", pron: "네이버", ko: "이웃", zh: "邻居" },
      { en: "elementary", pron: "엘리멘터리", ko: "초등의", zh: "小学的" }
    ],
    sentences: [
      { en: "I'm a mom of three.", pron: "아임 어 맘 오브 쓰리.", ko: "저는 세 아이의 엄마예요.", kind: "상태", parts: "S:I|L:'m|C:a mom of three" },
      { en: "She is an elementary school student.", pron: "쉬 이즈 언 엘리멘터리 스쿨 스튜던트.", ko: "아이는 초등학생이에요.", kind: "상태", parts: "S:She|L:is|C:an elementary school student" },
      { en: "We are good friends.", pron: "위 아 굿 프렌즈.", ko: "우리는 좋은 친구예요.", kind: "상태", parts: "S:We|L:are|C:good friends" }
    ],
    challenge: { en: "He is my neighbor and my friend.", pron: "히 이즈 마이 네이버 앤 마이 프렌드.", ko: "그분은 제 이웃이자 친구예요.", kind: "상태", parts: "S:He|L:is|C:my neighbor and my friend" },
    grammar: "상태 두 번째 모양: <b>am / are / is + 사람·사물 이름</b>. 중국어 '我<b>是</b>妈妈'의 是와 같은 자리예요. 한 명일 때는 앞에 <b>a</b>를 붙여요 → <b>a</b> mom, <b>a</b> student. 아/에/이/오/우 소리로 시작하면 <b>an</b> → <b>an</b> elementary school student. 여러 명은 a 없이 끝에 s → friend<b>s</b>.",
    dialogue: [
      { who: "A", en: "Is she your daughter?", answer: "" },
      { who: "B", en: "Yes. She is an elementary school ___.", answer: "student" },
      { who: "A", en: "Who is he?", answer: "" },
      { who: "B", en: "He is my ___, Mr. Kim.", answer: "neighbor" },
      { who: "A", en: "Are you good ___?", answer: "friends" },
      { who: "B", en: "Yes, we are. And I'm a ___ of three!", answer: "mom" }
    ],
    quizLabel: "Day 11 복습 퀴즈",
    quiz: [
      { q: "'오늘 조금 피곤해요'를 영어로?", a: "I'm a little tired today." },
      { q: "'아이가 지금 아주 배고파요'를 영어로?", a: "She is very hungry now." },
      { q: "She 뒤에는 am / are / is 중 무엇?", a: "is (She is ~)" }
    ]
  },
  {
    day: 13,
    title: "상태 말하기 ③ 어디에 있는지 말하기",
    situation: "전화로 '지금 어디예요?' 하고 물을 때 답해요.",
    words: [
      { en: "at", pron: "앳", ko: "~에 (그 곳에)", zh: "在" },
      { en: "office", pron: "오피스", ko: "사무실", zh: "办公室" },
      { en: "kitchen", pron: "키친", ko: "부엌", zh: "厨房" },
      { en: "outside", pron: "아웃사이드", ko: "밖에", zh: "外面" },
      { en: "front", pron: "프런트", ko: "앞", zh: "前面" }
    ],
    sentences: [
      { en: "I'm at home right now.", pron: "아임 앳 홈 라잇 나우.", ko: "지금 집에 있어요.", kind: "상태", parts: "S:I|L:'m|C:at home|M:right now" },
      { en: "She is at school today.", pron: "쉬 이즈 앳 스쿨 투데이.", ko: "아이는 오늘 학교에 있어요.", kind: "상태", parts: "S:She|L:is|C:at school|M:today" },
      { en: "He is in the office.", pron: "히 이즈 인 디 오피스.", ko: "그는 사무실에 있어요.", kind: "상태", parts: "S:He|L:is|C:in the office" }
    ],
    challenge: { en: "I'm in front of the school.", pron: "아임 인 프런트 오브 더 스쿨.", ko: "학교 앞에 있어요.", kind: "상태", parts: "S:I|L:'m|C:in front of the school" },
    grammar: "상태 세 번째 모양: <b>am / are / is + 장소</b>. 중국어 '我<b>在</b>家'의 在 = 영어는 <b>am + at</b>. <b>at</b>은 지도 위의 점처럼 '그 곳에'(at home, at school), <b>in</b>은 상자처럼 '그 안에'(in the kitchen, in Seoul). <b>in front of</b> = ~ 앞에 (통째로 외우기!).",
    dialogue: [
      { who: "A", en: "Hi! Are you at ___?", answer: "home" },
      { who: "B", en: "No, I'm ___ now.", answer: "outside" },
      { who: "A", en: "Where is your husband?", answer: "" },
      { who: "B", en: "He is in the ___.", answer: "office" },
      { who: "A", en: "And the kids?", answer: "" },
      { who: "B", en: "They are ___ school.", answer: "at" }
    ],
    quizLabel: "Day 12 복습 퀴즈",
    quiz: [
      { q: "'저는 세 아이의 엄마예요'를 영어로?", a: "I'm a mom of three." },
      { q: "'우리는 좋은 친구예요'를 영어로?", a: "We are good friends." },
      { q: "elementary school student 앞에는 a일까요, an일까요?", a: "an (an elementary school student)" }
    ]
  },
  {
    day: 14,
    title: "상태 말하기 ④ 지금 하는 중",
    situation: "'지금 뭐 해요?' 하고 물을 때 답해요.",
    words: [
      { en: "make", pron: "메이크", ko: "만들다", zh: "做" },
      { en: "dinner", pron: "디너", ko: "저녁밥", zh: "晚饭" },
      { en: "wait", pron: "웨이트", ko: "기다리다", zh: "等" },
      { en: "clean", pron: "클린", ko: "청소하다", zh: "打扫" },
      { en: "later", pron: "레이터", ko: "나중에", zh: "待会儿" }
    ],
    sentences: [
      { en: "I'm making dinner right now.", pron: "아임 메이킹 디너 라잇 나우.", ko: "지금 저녁 만드는 중이에요.", kind: "상태 (하는 중)", parts: "S:I|V:'m making|O:dinner|M:right now" },
      { en: "She is doing her homework.", pron: "쉬 이즈 두잉 허 홈워크.", ko: "아이는 숙제하는 중이에요.", kind: "상태 (하는 중)", parts: "S:She|V:is doing|O:her homework" },
      { en: "We are waiting for the bus.", pron: "위 아 웨이팅 포 더 버스.", ko: "우리는 버스를 기다리는 중이에요.", kind: "상태 (하는 중)", parts: "S:We|V:are waiting|M:for the bus" }
    ],
    challenge: { en: "I'm cleaning now, I'll call you later.", pron: "아임 클리닝 나우, 아일 콜 유 레이터.", ko: "지금 청소 중이라 나중에 전화할게요.", kind: "상태 (하는 중) + 행동", parts: "S:I|V:'m cleaning|M:now|S:I|A:'ll|V:call|O:you|M:later" },
    grammar: "상태 네 번째 모양: <b>am / are / is + 동사ing</b> = 지금 ~하는 중 (중국어 '<b>正在</b>'). 동사는 원래 모양 그대로는 am 뒤에 설 수 없어요 → I am make ❌ / I am mak<b>ing</b> ⭕. ing라는 옷을 입어야 같이 설 수 있어요. e로 끝나면 e를 빼고 ing → make → mak<b>ing</b>.",
    dialogue: [
      { who: "A", en: "Hi, what are you doing?", answer: "" },
      { who: "B", en: "I'm ___ dinner right now.", answer: "making" },
      { who: "A", en: "Where is your daughter?", answer: "" },
      { who: "B", en: "She is ___ her homework.", answer: "doing" },
      { who: "A", en: "Can you talk now?", answer: "" },
      { who: "B", en: "Sorry, I'll call you ___.", answer: "later" }
    ],
    quizLabel: "Day 13 복습 퀴즈",
    quiz: [
      { q: "'지금 집에 있어요'를 영어로?", a: "I'm at home right now." },
      { q: "'학교 앞에 있어요'를 영어로?", a: "I'm in front of the school." },
      { q: "'부엌에'는 at일까요, in일까요?", a: "in (in the kitchen)" }
    ]
  },
  {
    day: 15,
    title: "행동 말하기 (평소에 하는 일)",
    situation: "나와 가족이 평소에 무엇을 하는지 말해요.",
    words: [
      { en: "study", pron: "스터디", ko: "공부하다", zh: "学习" },
      { en: "work", pron: "워크", ko: "일하다", zh: "工作" },
      { en: "read", pron: "리드", ko: "읽다", zh: "读" },
      { en: "drink", pron: "드링크", ko: "마시다", zh: "喝" },
      { en: "every day", pron: "에브리 데이", ko: "매일", zh: "每天" }
    ],
    sentences: [
      { en: "I study English every day.", pron: "아이 스터디 잉글리시 에브리 데이.", ko: "저는 매일 영어를 공부해요.", kind: "행동", parts: "S:I|V:study|O:English|M:every day" },
      { en: "She reads books at night.", pron: "쉬 리즈 북스 앳 나잇.", ko: "아이는 밤에 책을 읽어요.", kind: "행동", parts: "S:She|V:reads|O:books|M:at night" },
      { en: "My husband works in Seoul.", pron: "마이 허즈번드 웍스 인 서울.", ko: "남편은 서울에서 일해요.", kind: "행동", parts: "S:My husband|V:works|M:in Seoul" }
    ],
    challenge: { en: "I drink coffee and read every morning.", pron: "아이 드링크 커피 앤 리드 에브리 모닝.", ko: "저는 매일 아침 커피를 마시고 책을 읽어요.", kind: "행동", parts: "S:I|V:drink|O:coffee|J:and|V:read|M:every morning" },
    grammar: "<b>행동</b>을 말할 때는 am/are/is를 <b>빼고</b> 동사를 바로 써요 → I study ⭕ / I am study ❌. He·She·남편·아이처럼 '다른 한 사람'이면 동사 끝에 <b>s</b> → She read<b>s</b>, He work<b>s</b>. 고르는 법: 피곤해(상태) = I<b>'m</b> tired / 공부해(행동) = I <b>study</b>.",
    dialogue: [
      { who: "A", en: "What do you do every day?", answer: "" },
      { who: "B", en: "I ___ English every day.", answer: "study" },
      { who: "A", en: "Wow! And your daughter?", answer: "" },
      { who: "B", en: "She ___ books at night.", answer: "reads" },
      { who: "A", en: "Does your husband work in Seoul?", answer: "" },
      { who: "B", en: "Yes, he ___ in Seoul.", answer: "works" }
    ],
    quizLabel: "Day 14 복습 퀴즈",
    quiz: [
      { q: "'지금 저녁 만드는 중이에요'를 영어로?", a: "I'm making dinner right now." },
      { q: "'우리는 버스를 기다리는 중이에요'를 영어로?", a: "We are waiting for the bus." },
      { q: "'I am make dinner'는 어디가 틀렸을까요?", a: "am 뒤에는 making (I am making dinner.)" }
    ]
  },
  {
    day: 16,
    title: "상태 물어보기 (Are you? / Is she?)",
    situation: "선생님께 전화해서 아이가 괜찮은지 물어봐요.",
    words: [
      { en: "okay", pron: "오케이", ko: "괜찮은", zh: "没事，还好" },
      { en: "ready", pron: "레디", ko: "준비된", zh: "准备好" },
      { en: "sleepy", pron: "슬리피", ko: "졸린", zh: "困" },
      { en: "here", pron: "히어", ko: "여기", zh: "这里" },
      { en: "still", pron: "스틸", ko: "아직", zh: "还" }
    ],
    sentences: [
      { en: "Are you ready for school?", pron: "아 유 레디 포 스쿨?", ko: "학교 갈 준비 됐니?", kind: "상태", parts: "L:Are|S:you|C:ready|M:for school" },
      { en: "Is she still at school?", pron: "이즈 쉬 스틸 앳 스쿨?", ko: "아이가 아직 학교에 있나요?", kind: "상태", parts: "L:Is|S:she|M:still|C:at school" },
      { en: "Is the teacher here today?", pron: "이즈 더 티처 히어 투데이?", ko: "선생님 오늘 계신가요?", kind: "상태", parts: "L:Is|S:the teacher|C:here|M:today" }
    ],
    challenge: { en: "Is she doing well in class?", pron: "이즈 쉬 두잉 웰 인 클래스?", ko: "아이가 수업에서 잘하고 있나요?", kind: "상태 (하는 중)", parts: "A:Is|S:she|V:doing|M:well|M:in class" },
    grammar: "상태를 물을 때는 <b>am/are/is를 맨 앞으로</b> 보내요. She <b>is</b> at school. → <b>Is</b> she at school? 중국어는 끝에 吗를 붙이지만 영어는 자리를 바꿔요. 네 가지 모양 모두 똑같아요: <b>Are you</b> tired? / <b>Is he</b> your teacher? / <b>Is she</b> at school? / <b>Is she</b> doing well? 대답은 Yes, she is. / No, she isn't.",
    dialogue: [
      { who: "A", en: "Hello, this is Luna. Is she ___ at school?", answer: "still" },
      { who: "B", en: "Yes, she is ___ with me.", answer: "here" },
      { who: "A", en: "Is she ___?", answer: "okay" },
      { who: "B", en: "Yes, she is. She is a little ___.", answer: "sleepy" },
      { who: "A", en: "___ she doing well in class?", answer: "Is" },
      { who: "B", en: "Yes, she is doing very well!", answer: "" }
    ],
    quizLabel: "Day 15 복습 퀴즈",
    quiz: [
      { q: "'저는 매일 영어를 공부해요'를 영어로?", a: "I study English every day." },
      { q: "'남편은 서울에서 일해요'를 영어로?", a: "My husband works in Seoul." },
      { q: "She 뒤에 read를 쓰면 어떻게 바뀔까요?", a: "reads (She reads books.)" }
    ]
  },
  {
    day: 17,
    title: "행동 물어보기 (Do you? / Does she?)",
    situation: "선생님께 아이의 학교생활과 준비물을 물어봐요.",
    words: [
      { en: "speak", pron: "스피크", ko: "말하다", zh: "说" },
      { en: "eat", pron: "잇", ko: "먹다", zh: "吃" },
      { en: "need", pron: "니드", ko: "필요하다", zh: "需要" },
      { en: "bring", pron: "브링", ko: "가져오다", zh: "带来" },
      { en: "anything", pron: "애니씽", ko: "무엇이든, 뭔가", zh: "什么东西" }
    ],
    sentences: [
      { en: "Do you speak Korean?", pron: "두 유 스피크 코리안?", ko: "한국어 하세요?", kind: "행동", parts: "A:Do|S:you|V:speak|O:Korean" },
      { en: "Does she eat lunch well?", pron: "더즈 쉬 잇 런치 웰?", ko: "아이가 점심 잘 먹나요?", kind: "행동", parts: "A:Does|S:she|V:eat|O:lunch|M:well" },
      { en: "Do I need to bring anything?", pron: "두 아이 니드 투 브링 애니씽?", ko: "제가 뭐 가져가야 하나요?", kind: "행동", parts: "A:Do|S:I|V:need|O:to bring anything" }
    ],
    challenge: { en: "Does she get along with her friends?", pron: "더즈 쉬 겟 얼롱 위드 허 프렌즈?", ko: "아이가 친구들과 잘 지내나요?", kind: "행동", parts: "A:Does|S:she|V:get along|M:with her friends" },
    grammar: "행동을 물을 때는 맨 앞에 <b>Do</b>를 놓아요. You speak Korean. → <b>Do</b> you speak Korean? He/She일 때는 <b>Does</b>. 이때 동사의 s는 Does가 가져가서 동사는 원래 모양이에요 → <b>Does</b> she <b>eat</b> ⭕ / Does she eats ❌. 상태 질문(Are/Is)과 섞지 않기 → Are you speak ❌. 대답은 Yes, I do. / No, she doesn't.",
    dialogue: [
      { who: "A", en: "Excuse me, do you ___ Korean?", answer: "speak" },
      { who: "B", en: "Yes, a little.", answer: "" },
      { who: "A", en: "___ she eat lunch well?", answer: "Does" },
      { who: "B", en: "Yes, she does. She eats very well.", answer: "" },
      { who: "A", en: "Do I ___ to bring anything tomorrow?", answer: "need" },
      { who: "B", en: "Please ___ a water bottle.", answer: "bring" }
    ],
    quizLabel: "Day 16 복습 퀴즈",
    quiz: [
      { q: "'아이가 아직 학교에 있나요?'를 영어로?", a: "Is she still at school?" },
      { q: "'학교 갈 준비 됐니?'를 영어로?", a: "Are you ready for school?" },
      { q: "'She is okay.'를 질문으로 바꾸면?", a: "Is she okay?" }
    ]
  },
  {
    day: 18,
    title: "지난 상태 말하기 (was / were)",
    situation: "아이가 어제 결석한 이유를 선생님께 말해요.",
    words: [
      { en: "yesterday", pron: "예스터데이", ko: "어제", zh: "昨天" },
      { en: "last night", pron: "래스트 나잇", ko: "어젯밤", zh: "昨晚" },
      { en: "absent", pron: "앱슨트", ko: "결석한", zh: "缺席" },
      { en: "better", pron: "베터", ko: "더 나은", zh: "好一些" },
      { en: "all day", pron: "올 데이", ko: "하루 종일", zh: "一整天" }
    ],
    sentences: [
      { en: "She was sick yesterday.", pron: "쉬 워즈 식 예스터데이.", ko: "아이가 어제 아팠어요.", kind: "상태", parts: "S:She|L:was|C:sick|M:yesterday" },
      { en: "We were at home last night.", pron: "위 워 앳 홈 래스트 나잇.", ko: "어젯밤에 우리는 집에 있었어요.", kind: "상태", parts: "S:We|L:were|C:at home|M:last night" },
      { en: "Were you busy last week?", pron: "워 유 비지 래스트 위크?", ko: "지난주에 바쁘셨어요?", kind: "상태", parts: "L:Were|S:you|C:busy|M:last week" }
    ],
    challenge: { en: "She was absent, but she is better now.", pron: "쉬 워즈 앱슨트, 벗 쉬 이즈 베터 나우.", ko: "결석했지만 지금은 나아졌어요.", kind: "상태", parts: "S:She|L:was|C:absent|J:but|S:she|L:is|C:better|M:now" },
    grammar: "지난 상태는 am/is → <b>was</b>, are → <b>were</b>로만 바꾸면 돼요. 뒤에 오는 네 가지 모양은 그대로! I <b>was</b> tired. / She <b>was</b> at school. / We <b>were</b> friends. 질문은 똑같이 앞으로 → <b>Was</b> she okay? / <b>Were</b> you busy? 중국어는 '昨天'만 붙이면 되지만, 영어는 동사도 꼭 바꿔야 해요.",
    dialogue: [
      { who: "A", en: "She was ___ yesterday. Is she okay?", answer: "absent" },
      { who: "B", en: "She ___ sick yesterday.", answer: "was" },
      { who: "A", en: "Oh no. Were you at home ___ day?", answer: "all" },
      { who: "B", en: "Yes, we ___ at home.", answer: "were" },
      { who: "A", en: "How is she today?", answer: "" },
      { who: "B", en: "She is ___ now. Thank you.", answer: "better" }
    ],
    quizLabel: "Day 17 복습 퀴즈",
    quiz: [
      { q: "'한국어 하세요?'를 영어로?", a: "Do you speak Korean?" },
      { q: "'아이가 점심 잘 먹나요?'를 영어로?", a: "Does she eat lunch well?" },
      { q: "'Does she eats'는 어디가 틀렸을까요?", a: "Does 뒤에는 eat (Does she eat ~?)" }
    ]
  },
  {
    day: 19,
    title: "지난 행동 말하기 (-ed / Did you?)",
    situation: "어제 무엇을 했는지 말하고, 상대에게도 물어봐요.",
    words: [
      { en: "finish", pron: "피니시", ko: "끝내다", zh: "完成" },
      { en: "watch", pron: "와치", ko: "보다", zh: "看" },
      { en: "went", pron: "웬트", ko: "갔다 (go의 과거)", zh: "去了" },
      { en: "had", pron: "해드", ko: "먹었다, 가졌다 (have의 과거)", zh: "吃了，有了" },
      { en: "already", pron: "올레디", ko: "이미", zh: "已经" }
    ],
    sentences: [
      { en: "She already finished her homework.", pron: "쉬 올레디 피니시트 허 홈워크.", ko: "아이는 이미 숙제를 끝냈어요.", kind: "행동", parts: "S:She|M:already|V:finished|O:her homework" },
      { en: "We went to the park yesterday.", pron: "위 웬트 투 더 파크 예스터데이.", ko: "우리는 어제 공원에 갔어요.", kind: "행동", parts: "S:We|V:went|M:to the park|M:yesterday" },
      { en: "Did you have lunch?", pron: "디 쥬 해브 런치?", ko: "점심 드셨어요?", kind: "행동", parts: "A:Did|S:you|V:have|O:lunch" }
    ],
    challenge: { en: "We watched a movie last night.", pron: "위 와치트 어 무비 래스트 나잇.", ko: "우리는 어젯밤에 영화를 봤어요.", kind: "행동", parts: "S:We|V:watched|O:a movie|M:last night" },
    grammar: "지난 행동은 동사 끝에 <b>ed</b>를 붙여요 → finish<b>ed</b>, watch<b>ed</b>. 모양이 통째로 바뀌는 동사는 외워요 → go → <b>went</b>, have → <b>had</b>. 질문은 <b>Did</b> + 원래 모양 → <b>Did</b> you <b>have</b> lunch? ⭕ / Did you had ❌ (과거 표시는 Did가 이미 했어요). 대답은 Yes, I did. / No, I didn't.",
    dialogue: [
      { who: "A", en: "Did you ___ lunch?", answer: "have" },
      { who: "B", en: "Yes, I did. We ___ to the park, too.", answer: "went" },
      { who: "A", en: "Nice! Did she ___ her homework?", answer: "finish" },
      { who: "B", en: "Yes, she ___ finished it.", answer: "already" },
      { who: "A", en: "What did you do last night?", answer: "" },
      { who: "B", en: "We ___ a movie.", answer: "watched" }
    ],
    quizLabel: "Day 18 복습 퀴즈",
    quiz: [
      { q: "'아이가 어제 아팠어요'를 영어로?", a: "She was sick yesterday." },
      { q: "'어젯밤에 우리는 집에 있었어요'를 영어로?", a: "We were at home last night." },
      { q: "are의 과거 모양은?", a: "were" }
    ]
  },
  {
    day: 20,
    title: "앞으로의 일 말하기 (will) + Day 11~19 총정리",
    situation: "내일과 다음 주 계획을 선생님이나 친구에게 말해요.",
    words: [
      { en: "tomorrow", pron: "투모로", ko: "내일", zh: "明天" },
      { en: "soon", pron: "순", ko: "곧", zh: "很快" },
      { en: "there", pron: "데어", ko: "거기", zh: "那里" },
      { en: "visit", pron: "비짓", ko: "방문하다", zh: "拜访，看望" },
      { en: "next week", pron: "넥스트 위크", ko: "다음 주", zh: "下周" }
    ],
    sentences: [
      { en: "I will be there soon.", pron: "아이 윌 비 데어 순.", ko: "곧 도착할게요.", kind: "상태", parts: "S:I|A:will|L:be|C:there|M:soon" },
      { en: "I will pick her up tomorrow.", pron: "아이 윌 픽 허 업 투모로.", ko: "내일 제가 아이를 데리러 갈게요.", kind: "행동", parts: "S:I|A:will|V:pick|O:her|V:up|M:tomorrow" },
      { en: "Will you be at school tomorrow?", pron: "윌 유 비 앳 스쿨 투모로?", ko: "내일 학교에 계실 건가요?", kind: "상태", parts: "A:Will|S:you|L:be|C:at school|M:tomorrow" }
    ],
    challenge: { en: "We will visit my parents next week.", pron: "위 윌 비짓 마이 페어런츠 넥스트 위크.", ko: "다음 주에 부모님을 뵈러 갈 거예요.", kind: "행동", parts: "S:We|A:will|V:visit|O:my parents|M:next week" },
    grammar: "앞으로의 일은 <b>will</b>. 상태면 <b>will be</b> + 네 가지 모양(I will be busy / I will be there), 행동이면 <b>will + 동사</b>(I will pick her up). will 뒤는 항상 원래 모양이고, She여도 s를 안 붙여요. 질문은 <b>Will you ~?</b><br><b>한눈에 정리</b> — 상태: am/are/is → was/were → will be · 행동: work → worked → will work · 질문: Are you? / Do you? → Were you? / Did you? → Will you?",
    dialogue: [
      { who: "A", en: "Will you be at school ___?", answer: "tomorrow" },
      { who: "B", en: "Yes. I will ___ her up at three.", answer: "pick" },
      { who: "A", en: "Great. I will ___ there, too.", answer: "be" },
      { who: "B", en: "See you ___!", answer: "soon" },
      { who: "A", en: "Any plans next week?", answer: "" },
      { who: "B", en: "We will ___ my parents next week.", answer: "visit" }
    ],
    quizLabel: "Day 11~19 총복습 퀴즈",
    quiz: [
      { q: "(Day 11 · 상태) '오늘 조금 피곤해요'를 영어로?", a: "I'm a little tired today." },
      { q: "(Day 14 · 하는 중) '지금 저녁 만드는 중이에요'를 영어로?", a: "I'm making dinner right now." },
      { q: "(Day 15 · 행동) '저는 매일 영어를 공부해요'를 영어로?", a: "I study English every day." },
      { q: "(Day 17 · 행동 질문) '아이가 점심 잘 먹나요?'를 영어로?", a: "Does she eat lunch well?" },
      { q: "(Day 19 · 지난 행동) '점심 드셨어요?'를 영어로?", a: "Did you have lunch?" }
    ]
  },
  {
    day: 21,
    title: "아니라고 말하기 ① 상태 (am not / isn't / aren't)",
    situation: "\"아파요?\" \"바빠요?\" 하고 물을 때 '아니에요'라고 대답해요.",
    words: [
      { en: "sure", pron: "슈어", ko: "확실한", zh: "确定" },
      { en: "worried", pron: "워리드", ko: "걱정하는", zh: "担心" },
      { en: "cold", pron: "콜드", ko: "추운, 차가운", zh: "冷" },
      { en: "angry", pron: "앵그리", ko: "화난", zh: "生气" },
      { en: "just", pron: "저스트", ko: "그냥, 단지", zh: "只是" }
    ],
    sentences: [
      { en: "I'm not sure about that.", pron: "아임 낫 슈어 어바웃 댓.", ko: "그건 잘 모르겠어요. (확실하지 않아요)", kind: "상태", parts: "S:I|L:'m not|C:sure|M:about that" },
      { en: "She isn't sick today.", pron: "쉬 이즌트 씩 투데이.", ko: "아이는 오늘 안 아파요.", kind: "상태", parts: "S:She|L:isn't|C:sick|M:today" },
      { en: "We aren't busy this weekend.", pron: "위 안트 비지 디스 위켄드.", ko: "우리는 이번 주말에 안 바빠요.", kind: "상태", parts: "S:We|L:aren't|C:busy|M:this weekend" }
    ],
    challenge: { en: "I'm not angry, I'm just tired.", pron: "아임 낫 앵그리, 아임 저스트 타이어드.", ko: "화난 게 아니라 그냥 피곤해요.", kind: "상태", parts: "S:I|L:'m not|C:angry|S:I|L:'m|C:just tired" },
    grammar: "'아니에요'도 먼저 골라요: <b>상태</b>인가, <b>행동</b>인가? 상태면 am / are / is <b>바로 뒤에 not</b>만 넣어요. is not = <b>isn't</b>(이즌트), are not = <b>aren't</b>(안트). am not은 줄인 모양이 없어서 <b>I'm not</b>이라고 해요. 중국어 '我不累'처럼 not 하나만 넣으면 끝! 단, 상태에는 don't를 쓰지 않아요 → I don't tired ❌ / I<b>'m not</b> tired ⭕",
    dialogue: [
      { who: "A", en: "Is she sick today?", answer: "" },
      { who: "B", en: "No, she ___ sick. She's okay.", answer: "isn't" },
      { who: "A", en: "Are you ___ this weekend?", answer: "busy" },
      { who: "B", en: "No, we ___ busy.", answer: "aren't" },
      { who: "A", en: "It's cold outside. I'm a little ___.", answer: "worried" },
      { who: "B", en: "Is it very cold? I'm not ___.", answer: "sure" }
    ],
    quizLabel: "Day 20 복습 퀴즈",
    quiz: [
      { q: "'곧 도착할게요'를 영어로?", a: "I will be there soon." },
      { q: "'내일 제가 아이를 데리러 갈게요'를 영어로?", a: "I will pick her up tomorrow." },
      { q: "She will 뒤의 동사에 s를 붙일까요?", a: "안 붙여요 (She will go.)" }
    ]
  },
  {
    day: 22,
    title: "아니라고 말하기 ② 행동 (don't / doesn't)",
    situation: "안 하는 일, 안 먹는 음식을 선생님이나 친구에게 말해요.",
    words: [
      { en: "know", pron: "노", ko: "알다", zh: "知道" },
      { en: "understand", pron: "언더스탠드", ko: "이해하다", zh: "明白" },
      { en: "meat", pron: "밋", ko: "고기", zh: "肉" },
      { en: "milk", pron: "밀크", ko: "우유", zh: "牛奶" },
      { en: "word", pron: "워드", ko: "단어", zh: "单词" }
    ],
    sentences: [
      { en: "I don't know her name.", pron: "아이 돈트 노 허 네임.", ko: "저는 그분 이름을 몰라요.", kind: "행동", parts: "S:I|A:don't|V:know|O:her name" },
      { en: "She doesn't drink milk.", pron: "쉬 더즌트 드링크 밀크.", ko: "아이는 우유를 안 마셔요.", kind: "행동", parts: "S:She|A:doesn't|V:drink|O:milk" },
      { en: "We don't work on weekends.", pron: "위 돈트 워크 온 위켄즈.", ko: "우리는 주말에 일하지 않아요.", kind: "행동", parts: "S:We|A:don't|V:work|M:on weekends" }
    ],
    challenge: { en: "Sorry, I don't understand that word.", pron: "쏘리, 아이 돈트 언더스탠드 댓 워드.", ko: "죄송해요, 그 단어를 모르겠어요.", kind: "행동", parts: "X:Sorry|S:I|A:don't|V:understand|O:that word" },
    grammar: "행동이 아니라고 할 때는 동사 <b>앞에 don't</b>(돈트)를 넣어요. He / She면 <b>doesn't</b>(더즌트). doesn't 뒤의 동사는 <b>원래 모양</b>이에요 → She doesn't <b>drink</b> ⭕ / She doesn't drinks ❌ (s는 does가 이미 가져갔어요. Day 17과 같은 규칙!) 중국어는 상태도 행동도 '不' 하나지만, 영어는 나눠요 → 상태: I<b>'m not</b> tired. / 행동: I <b>don't</b> know.",
    dialogue: [
      { who: "A", en: "Does she drink milk?", answer: "" },
      { who: "B", en: "No, she ___ drink milk.", answer: "doesn't" },
      { who: "A", en: "Okay. Does she eat ___?", answer: "meat" },
      { who: "B", en: "Yes, but she doesn't ___ spicy food.", answer: "eat" },
      { who: "A", en: "Do you ___ the new teacher?", answer: "know" },
      { who: "B", en: "No, I ___ know her name.", answer: "don't" }
    ],
    quizLabel: "Day 21 복습 퀴즈",
    quiz: [
      { q: "'그건 잘 모르겠어요(확실하지 않아요)'를 영어로?", a: "I'm not sure about that." },
      { q: "'아이는 오늘 안 아파요'를 영어로?", a: "She isn't sick today." },
      { q: "'I am not'을 줄이면?", a: "I'm not (amn't 라는 말은 없어요)" }
    ]
  },
  {
    day: 23,
    title: "지난 일 아니라고 말하기 (wasn't / didn't)",
    situation: "어제 못 한 일, 없었던 일을 말하고 사과해요.",
    words: [
      { en: "sleep", pron: "슬립", ko: "자다", zh: "睡觉" },
      { en: "call", pron: "콜", ko: "전화하다", zh: "打电话" },
      { en: "see", pron: "씨", ko: "보다 (눈에 들어오다)", zh: "看见" },
      { en: "message", pron: "메시지", ko: "메시지", zh: "消息" },
      { en: "sorry", pron: "쏘리", ko: "미안한", zh: "对不起" }
    ],
    sentences: [
      { en: "I wasn't at home yesterday.", pron: "아이 워즌트 앳 홈 예스터데이.", ko: "어제 집에 없었어요.", kind: "상태", parts: "S:I|L:wasn't|C:at home|M:yesterday" },
      { en: "She didn't sleep well last night.", pron: "쉬 디든트 슬립 웰 래스트 나잇.", ko: "아이가 어젯밤에 잘 못 잤어요.", kind: "행동", parts: "S:She|A:didn't|V:sleep|M:well|M:last night" },
      { en: "I didn't see your message.", pron: "아이 디든트 씨 유어 메시지.", ko: "메시지를 못 봤어요.", kind: "행동", parts: "S:I|A:didn't|V:see|O:your message" }
    ],
    challenge: { en: "Sorry, I didn't call you yesterday.", pron: "쏘리, 아이 디든트 콜 유 예스터데이.", ko: "미안해요, 어제 전화를 못 했어요.", kind: "행동", parts: "X:Sorry|S:I|A:didn't|V:call|O:you|M:yesterday" },
    grammar: "지난 일도 똑같이 골라요. 지난 <b>상태</b>가 아니면 <b>wasn't</b>(워즌트) / <b>weren't</b>(원트). 지난 <b>행동</b>이 아니면 <b>didn't</b>(디든트) + 원래 모양 → I didn't <b>see</b> ⭕ / I didn't saw ❌ (과거 표시는 did가 이미 했어요. Day 19의 Did you ~? 와 같아요.) didn't는 I든 She든 <b>모두 똑같이</b> 써서 편해요.",
    dialogue: [
      { who: "A", en: "I ___ you yesterday.", answer: "called" },
      { who: "B", en: "Sorry, I ___ at home.", answer: "wasn't" },
      { who: "A", en: "Did you see my ___?", answer: "message" },
      { who: "B", en: "No, I didn't ___ it. Sorry.", answer: "see" },
      { who: "A", en: "It's okay. You look tired.", answer: "" },
      { who: "B", en: "Yes. She didn't ___ well last night.", answer: "sleep" }
    ],
    quizLabel: "Day 22 복습 퀴즈",
    quiz: [
      { q: "'저는 그분 이름을 몰라요'를 영어로?", a: "I don't know her name." },
      { q: "'아이는 우유를 안 마셔요'를 영어로?", a: "She doesn't drink milk." },
      { q: "She doesn't 뒤에는 eat일까요, eats일까요?", a: "eat (She doesn't eat meat.)" }
    ]
  },
  {
    day: 24,
    title: "할 수 있어요 (can / can't)",
    situation: "내가 할 수 있는 것과 못 하는 것을 소개해요.",
    words: [
      { en: "can", pron: "캔", ko: "~할 수 있다", zh: "会，能" },
      { en: "swim", pron: "스윔", ko: "수영하다", zh: "游泳" },
      { en: "drive", pron: "드라이브", ko: "운전하다", zh: "开车" },
      { en: "ride", pron: "라이드", ko: "타다", zh: "骑" },
      { en: "bike", pron: "바이크", ko: "자전거", zh: "自行车" }
    ],
    sentences: [
      { en: "I can speak Chinese and Korean.", pron: "아이 캔 스픽 차이니즈 앤 코리언.", ko: "저는 중국어와 한국어를 할 수 있어요.", kind: "행동", parts: "S:I|A:can|V:speak|O:Chinese and Korean" },
      { en: "She can ride a bike now.", pron: "쉬 캔 라이드 어 바이크 나우.", ko: "아이는 이제 자전거를 탈 수 있어요.", kind: "행동", parts: "S:She|A:can|V:ride|O:a bike|M:now" },
      { en: "We can't go out today.", pron: "위 캔트 고 아웃 투데이.", ko: "우리는 오늘 못 나가요.", kind: "행동", parts: "S:We|A:can't|V:go out|M:today" }
    ],
    challenge: { en: "I can drive, but I can't swim.", pron: "아이 캔 드라이브, 벗 아이 캔트 스윔.", ko: "운전은 할 수 있지만 수영은 못 해요.", kind: "행동", parts: "S:I|A:can|V:drive|J:but|S:I|A:can't|V:swim" },
    grammar: "<b>can</b>은 행동 앞에 붙이는 '도우미'예요. Day 20의 will과 규칙이 똑같아요: 뒤에는 항상 <b>원래 모양</b>, She여도 s를 안 붙여요 → She can <b>ride</b> ⭕ / She can rides ❌. 못 하면 <b>can't</b>(캔트). 중국어 '会'(배워서 할 줄 안다)와 '能'(할 수 있다)을 영어는 <b>둘 다 can</b>으로 말해요. 듣기 팁: can은 짧고 약하게, can't는 길고 세게 들려요.",
    dialogue: [
      { who: "A", en: "Can you speak Korean?", answer: "" },
      { who: "B", en: "Yes, I ___ speak Chinese and Korean.", answer: "can" },
      { who: "A", en: "Wow! Can your daughter ___ a bike?", answer: "ride" },
      { who: "B", en: "Yes, she can. But she ___ swim.", answer: "can't" },
      { who: "A", en: "Can you ___?", answer: "drive" },
      { who: "B", en: "Yes, I can. But we can't ___ out today.", answer: "go" }
    ],
    quizLabel: "Day 23 복습 퀴즈",
    quiz: [
      { q: "'어제 집에 없었어요'를 영어로?", a: "I wasn't at home yesterday." },
      { q: "'메시지를 못 봤어요'를 영어로?", a: "I didn't see your message." },
      { q: "I didn't 뒤에는 see일까요, saw일까요?", a: "see (I didn't see it.)" }
    ]
  },
  {
    day: 25,
    title: "부탁하기 (Can you ~? / Can I ~?)",
    situation: "선생님 말이 빨라서 못 알아들었을 때 다시 말해 달라고 부탁해요.",
    words: [
      { en: "say", pron: "쎄이", ko: "말하다", zh: "说" },
      { en: "again", pron: "어겐", ko: "다시", zh: "再" },
      { en: "ask", pron: "애스크", ko: "묻다", zh: "问" },
      { en: "question", pron: "퀘스천", ko: "질문", zh: "问题" },
      { en: "slowly", pron: "슬로울리", ko: "천천히", zh: "慢慢地" }
    ],
    sentences: [
      { en: "Can you say that again?", pron: "캔 유 쎄이 댓 어겐?", ko: "다시 말해 주실 수 있나요?", kind: "행동", parts: "A:Can|S:you|V:say|O:that|M:again" },
      { en: "Can I ask a question?", pron: "캔 아이 애스크 어 퀘스천?", ko: "질문해도 될까요?", kind: "행동", parts: "A:Can|S:I|V:ask|O:a question" },
      { en: "Can you speak slowly, please?", pron: "캔 유 스픽 슬로울리, 플리즈?", ko: "천천히 말해 주시겠어요?", kind: "행동", parts: "A:Can|S:you|V:speak|M:slowly|X:please" }
    ],
    challenge: { en: "Could you say that again, please?", pron: "쿠 쥬 쎄이 댓 어겐, 플리즈?", ko: "다시 한 번 말씀해 주시겠어요? (더 공손하게)", kind: "행동", parts: "A:Could|S:you|V:say|O:that|M:again|X:please" },
    grammar: "질문은 can을 <b>맨 앞으로</b> 보내요 (Will you ~? 와 같은 방법). <b>Can you ~?</b> = 해 줄 수 있어요? (부탁) / <b>Can I ~?</b> = 제가 해도 돼요? (허락). 끝에 <b>please</b>를 붙이면 부드러워져요. 더 공손하게는 <b>Could you ~?</b>(쿠 쥬). 대답은 <b>Sure.</b>(그럼요) / <b>Sorry, I can't.</b>(미안해요, 안 돼요). 못 알아들었을 때 웃고 넘기지 말고 이 문장을 쓰는 것이 실력이 느는 지름길이에요.",
    dialogue: [
      { who: "A", en: "She was very good in class today.", answer: "" },
      { who: "B", en: "Sorry, can you ___ that again?", answer: "say" },
      { who: "A", en: "Sure. She was very good today.", answer: "" },
      { who: "B", en: "Thank you. Can you speak ___, please?", answer: "slowly" },
      { who: "A", en: "Of course. Do you have a ___?", answer: "question" },
      { who: "B", en: "Yes. Can I ___ about her homework?", answer: "ask" }
    ],
    quizLabel: "Day 24 복습 퀴즈",
    quiz: [
      { q: "'저는 중국어와 한국어를 할 수 있어요'를 영어로?", a: "I can speak Chinese and Korean." },
      { q: "'우리는 오늘 못 나가요'를 영어로?", a: "We can't go out today." },
      { q: "She can 뒤에는 swim일까요, swims일까요?", a: "swim (She can swim.)" }
    ]
  },
  {
    day: 26,
    title: "해야 해요 (have to / don't have to)",
    situation: "아이를 데리러 가야 해서 먼저 일어나야 할 때 말해요.",
    words: [
      { en: "have to", pron: "해프 투", ko: "~해야 하다", zh: "得，必须" },
      { en: "leave", pron: "리브", ko: "떠나다, 나가다", zh: "离开" },
      { en: "hurry", pron: "허리", ko: "서두르다", zh: "赶快" },
      { en: "wake up", pron: "웨이크 업", ko: "(잠에서) 일어나다", zh: "起床" },
      { en: "pay", pron: "페이", ko: "돈을 내다", zh: "付钱" }
    ],
    sentences: [
      { en: "I have to leave now.", pron: "아이 해프 투 리브 나우.", ko: "지금 가야 해요.", kind: "행동", parts: "S:I|A:have to|V:leave|M:now" },
      { en: "She has to wake up early.", pron: "쉬 해스 투 웨이크 업 얼리.", ko: "아이는 일찍 일어나야 해요.", kind: "행동", parts: "S:She|A:has to|V:wake up|M:early" },
      { en: "You don't have to pay.", pron: "유 돈트 해프 투 페이.", ko: "돈 안 내셔도 돼요.", kind: "행동", parts: "S:You|A:don't have to|V:pay" }
    ],
    challenge: { en: "We have to hurry, we're late.", pron: "위 해프 투 허리, 위어 레이트.", ko: "서둘러야 해요, 우리 늦었어요.", kind: "행동 + 상태", parts: "S:We|A:have to|V:hurry|S:we|L:'re|C:late" },
    grammar: "꼭 해야 하는 일은 <b>have to + 원래 모양</b>. She / He면 <b>has to</b>(해스 투). 빨리 말하면 '해프터'처럼 들려요. <b>조심!</b> <b>don't have to</b>는 '하면 안 돼요(不可以)'가 아니라 <b>'안 해도 돼요(不用)'</b>예요 → You don't have to pay. = 不用付钱。 지난 일은 <b>had to</b> → I had to leave early. (일찍 가야 했어요.)",
    dialogue: [
      { who: "A", en: "Can you have coffee with me?", answer: "" },
      { who: "B", en: "Sorry, I ___ to leave now.", answer: "have" },
      { who: "A", en: "Oh, do you have to ___?", answer: "hurry" },
      { who: "B", en: "Yes. I have to ___ up my daughter.", answer: "pick" },
      { who: "A", en: "Okay. Do we have to ___ here?", answer: "pay" },
      { who: "B", en: "No, you ___ have to pay. It's free.", answer: "don't" }
    ],
    quizLabel: "Day 25 복습 퀴즈",
    quiz: [
      { q: "'다시 말해 주실 수 있나요?'를 영어로?", a: "Can you say that again?" },
      { q: "'질문해도 될까요?'를 영어로?", a: "Can I ask a question?" },
      { q: "Can you ~? 를 더 공손하게 바꾸면?", a: "Could you ~?" }
    ]
  },
  {
    day: 27,
    title: "하고 싶어요 (want to)",
    situation: "먹고 싶은 것, 배우고 싶은 것, 하기 싫은 것을 말해요.",
    words: [
      { en: "want", pron: "원트", ko: "원하다", zh: "想要" },
      { en: "learn", pron: "런", ko: "배우다", zh: "学" },
      { en: "buy", pron: "바이", ko: "사다", zh: "买" },
      { en: "try", pron: "트라이", ko: "해 보다, 먹어 보다", zh: "试" },
      { en: "something", pron: "썸띵", ko: "무언가", zh: "什么东西" }
    ],
    sentences: [
      { en: "I want to learn English.", pron: "아이 원 투 런 잉글리시.", ko: "영어를 배우고 싶어요.", kind: "행동", parts: "S:I|V:want|O:to learn English" },
      { en: "She wants to buy a book.", pron: "쉬 원츠 투 바이 어 북.", ko: "아이가 책을 사고 싶어 해요.", kind: "행동", parts: "S:She|V:wants|O:to buy a book" },
      { en: "I don't want to go out.", pron: "아이 돈트 원 투 고 아웃.", ko: "나가고 싶지 않아요.", kind: "행동", parts: "S:I|A:don't|V:want|O:to go out" }
    ],
    challenge: { en: "I want to eat something spicy.", pron: "아이 원 투 잇 썸띵 스파이시.", ko: "뭔가 매운 걸 먹고 싶어요.", kind: "행동", parts: "S:I|V:want|O:to eat something spicy" },
    grammar: "<b>want to + 원래 모양</b> = ~하고 싶다 (중국어 '想'). 빨리 말하면 '워너'처럼 들려요. want는 <b>행동</b> 동사라서 지금까지 배운 규칙이 그대로예요 → She면 <b>wants</b> to, 아니면 <b>don't</b> want to, 질문은 <b>Do you</b> want to ~? 물건을 원할 때는 to 없이 → I want water. / 행동을 원할 때는 to를 넣어요 → I want <b>to</b> drink water.",
    dialogue: [
      { who: "A", en: "What do you want to eat?", answer: "" },
      { who: "B", en: "I want to eat ___ spicy.", answer: "something" },
      { who: "A", en: "Okay! Do you want to ___ this?", answer: "try" },
      { who: "B", en: "Yes! And she ___ to buy a book later.", answer: "wants" },
      { who: "A", en: "Do you ___ to go out now?", answer: "want" },
      { who: "B", en: "No, I ___ want to go out. I'm tired.", answer: "don't" }
    ],
    quizLabel: "Day 26 복습 퀴즈",
    quiz: [
      { q: "'지금 가야 해요'를 영어로?", a: "I have to leave now." },
      { q: "'돈 안 내셔도 돼요'를 영어로?", a: "You don't have to pay." },
      { q: "She 뒤에는 have to일까요, has to일까요?", a: "has to (She has to wake up early.)" }
    ]
  },
  {
    day: 28,
    title: "미리 정한 계획 말하기 (be going to)",
    situation: "주말 계획, 다음 달 계획을 친구에게 말해요.",
    words: [
      { en: "plan", pron: "플랜", ko: "계획", zh: "计划" },
      { en: "travel", pron: "트래블", ko: "여행하다", zh: "旅行" },
      { en: "stay", pron: "스테이", ko: "머물다", zh: "待" },
      { en: "birthday", pron: "버스데이", ko: "생일", zh: "生日" },
      { en: "party", pron: "파티", ko: "파티", zh: "派对" }
    ],
    sentences: [
      { en: "I'm going to stay home today.", pron: "아임 고잉 투 스테이 홈 투데이.", ko: "오늘은 집에 있을 거예요.", kind: "상태 (계획)", parts: "S:I|A:'m going to|V:stay|M:home|M:today" },
      { en: "We're going to travel next month.", pron: "위어 고잉 투 트래블 넥스트 먼스.", ko: "우리는 다음 달에 여행 갈 거예요.", kind: "상태 (계획)", parts: "S:We|A:'re going to|V:travel|M:next month" },
      { en: "Are you going to come?", pron: "아 유 고잉 투 컴?", ko: "오실 거예요?", kind: "상태 (계획)", parts: "A:Are|S:you|A:going to|V:come" }
    ],
    challenge: { en: "We're going to have a birthday party.", pron: "위어 고잉 투 해브 어 버스데이 파티.", ko: "우리는 생일 파티를 할 거예요.", kind: "상태 (계획)", parts: "S:We|A:'re going to|V:have|O:a birthday party" },
    grammar: "미리 마음먹은 계획은 <b>am / are / is + going to + 원래 모양</b>. <b>상태</b> 틀(am/are/is) 안에 행동을 넣은 모양이라서 Day 14의 ing와 한 가족이에요. 그래서 아니면 <b>I'm not</b> going to, 질문은 <b>Are you</b> going to ~? (상태 규칙 그대로!) 빨리 말하면 '거너'처럼 들려요. <b>will</b>은 지금 막 정한 일·약속(I will be there soon), <b>going to</b>는 미리 정해 둔 계획. 지금 단계에서는 둘 중 아무거나 써도 다 통해요.",
    dialogue: [
      { who: "A", en: "Do you have any ___ this weekend?", answer: "plans" },
      { who: "B", en: "Yes. We're going to have a birthday ___.", answer: "party" },
      { who: "A", en: "Nice! Are you ___ to cook?", answer: "going" },
      { who: "B", en: "No, I'm ___ going to cook.", answer: "not" },
      { who: "A", en: "And next month?", answer: "" },
      { who: "B", en: "We're going to ___ to China.", answer: "travel" }
    ],
    quizLabel: "Day 27 복습 퀴즈",
    quiz: [
      { q: "'영어를 배우고 싶어요'를 영어로?", a: "I want to learn English." },
      { q: "'나가고 싶지 않아요'를 영어로?", a: "I don't want to go out." },
      { q: "want 뒤에 행동(동사)이 오면 사이에 무엇을 넣을까요?", a: "to (I want to eat.)" }
    ]
  },
  {
    day: 29,
    title: "궁금한 것 묻기 (What / When / Why / How)",
    situation: "수업 시간, 주말에 한 일 등 궁금한 것을 자세히 물어봐요.",
    words: [
      { en: "what", pron: "왓", ko: "무엇", zh: "什么" },
      { en: "when", pron: "웬", ko: "언제", zh: "什么时候" },
      { en: "why", pron: "와이", ko: "왜", zh: "为什么" },
      { en: "how", pron: "하우", ko: "어떻게, 어땠는지", zh: "怎么，怎么样" },
      { en: "start", pron: "스타트", ko: "시작하다", zh: "开始" }
    ],
    sentences: [
      { en: "When does the class start?", pron: "웬 더즈 더 클래스 스타트?", ko: "수업은 언제 시작해요?", kind: "행동", parts: "M:When|A:does|S:the class|V:start" },
      { en: "What did you do yesterday?", pron: "왓 디 쥬 두 예스터데이?", ko: "어제 뭐 하셨어요?", kind: "행동", parts: "O:What|A:did|S:you|V:do|M:yesterday" },
      { en: "How was your weekend?", pron: "하우 워즈 유어 위켄드?", ko: "주말 어떠셨어요?", kind: "상태", parts: "C:How|L:was|S:your weekend" }
    ],
    challenge: { en: "Why are you learning English?", pron: "와이 아 유 러닝 잉글리시?", ko: "왜 영어를 배우고 있어요?", kind: "상태 (하는 중)", parts: "M:Why|A:are|S:you|V:learning|O:English" },
    grammar: "궁금한 말(<b>What / When / Where / Why / How</b>)을 <b>맨 앞</b>에 놓고, 그 뒤는 지금까지 배운 질문을 그대로 붙여요. 상태 질문 → <b>How</b> + was your weekend? / 행동 질문 → <b>When</b> + does the class start? 중국어는 '你昨天做了<b>什么</b>?'처럼 궁금한 말이 제자리에 있지만, 영어는 <b>무조건 맨 앞</b>으로 나와요 → <b>What</b> did you do yesterday?",
    dialogue: [
      { who: "A", en: "___ was your weekend?", answer: "How" },
      { who: "B", en: "It was good. We went to the park.", answer: "" },
      { who: "A", en: "Nice. ___ did you do there?", answer: "What" },
      { who: "B", en: "We had lunch there.", answer: "" },
      { who: "A", en: "___ does the class start tomorrow?", answer: "When" },
      { who: "B", en: "It ___ at nine.", answer: "starts" }
    ],
    quizLabel: "Day 28 복습 퀴즈",
    quiz: [
      { q: "'오늘은 집에 있을 거예요'를 영어로?", a: "I'm going to stay home today." },
      { q: "'오실 거예요?'를 영어로?", a: "Are you going to come?" },
      { q: "going to 뒤의 동사는 어떤 모양일까요?", a: "원래 모양 (She is going to travel.)" }
    ]
  },
  {
    day: 30,
    title: "이유 말하기 (because / so) + Day 21~29 총정리",
    situation: "\"왜요?\" 하고 물을 때 이유를 붙여서 길게 대답해요. (말하기 시험 맛보기)",
    words: [
      { en: "because", pron: "비코즈", ko: "왜냐하면, ~라서", zh: "因为" },
      { en: "so", pron: "쏘", ko: "그래서", zh: "所以" },
      { en: "together", pron: "투게더", ko: "함께", zh: "一起" },
      { en: "important", pron: "임포턴트", ko: "중요한", zh: "重要" },
      { en: "reason", pron: "리즌", ko: "이유", zh: "理由" }
    ],
    sentences: [
      { en: "I'm happy because we're together.", pron: "아임 해피 비코즈 위어 투게더.", ko: "우리가 함께 있어서 행복해요.", kind: "상태", parts: "S:I|L:'m|C:happy|J:because|S:we|L:'re|C:together" },
      { en: "I can't go because I'm busy.", pron: "아이 캔트 고 비코즈 아임 비지.", ko: "바빠서 못 가요.", kind: "행동 + 상태", parts: "S:I|A:can't|V:go|J:because|S:I|L:'m|C:busy" },
      { en: "She was sick, so she was absent.", pron: "쉬 워즈 씩, 쏘 쉬 워즈 앱선트.", ko: "아이가 아파서 결석했어요.", kind: "상태", parts: "S:She|L:was|C:sick|J:so|S:she|L:was|C:absent" }
    ],
    challenge: { en: "I'm learning English because I want to travel.", pron: "아임 러닝 잉글리시 비코즈 아이 원 투 트래블.", ko: "여행하고 싶어서 영어를 배우고 있어요.", kind: "상태 (하는 중) + 행동", parts: "S:I|V:'m learning|O:English|J:because|S:I|V:want|O:to travel" },
    grammar: "이유는 <b>because + 문장</b>, 결과는 <b>so + 문장</b>. 뒤에 오는 문장은 상태든 행동이든 배운 그대로 붙여요. <b>조심!</b> 중국어는 '因为…所以…'를 짝으로 쓰지만, 영어는 <b>둘 중 하나만</b> 써요 → Because she was sick, so she was absent ❌ / She was sick, <b>so</b> she was absent ⭕<br><b>한눈에 정리 (Day 21~29)</b> — 아니에요: 상태 am not / isn't / aren't → wasn't / weren't · 행동 don't / doesn't → didn't · 도우미(뒤는 항상 원래 모양): can · have to · want to · be going to · 궁금한 말(What / When / Why / How)은 맨 앞",
    dialogue: [
      { who: "A", en: "Why are you learning English?", answer: "" },
      { who: "B", en: "___ I want to travel.", answer: "Because" },
      { who: "A", en: "Good ___! Can you come to the party tomorrow?", answer: "reason" },
      { who: "B", en: "Sorry, I can't go ___ I have to work.", answer: "because" },
      { who: "A", en: "That's okay. Family is ___.", answer: "important" },
      { who: "B", en: "Yes. She was sick, ___ we have to stay home.", answer: "so" }
    ],
    quizLabel: "Day 21~29 총복습 퀴즈",
    quiz: [
      { q: "(Day 21 · 상태 아니에요) '그건 잘 모르겠어요'를 영어로?", a: "I'm not sure about that." },
      { q: "(Day 22 · 행동 아니에요) '아이는 우유를 안 마셔요'를 영어로?", a: "She doesn't drink milk." },
      { q: "(Day 23 · 지난 일) '메시지를 못 봤어요'를 영어로?", a: "I didn't see your message." },
      { q: "(Day 25 · 부탁) '다시 말해 주실 수 있나요?'를 영어로?", a: "Can you say that again?" },
      { q: "(Day 26 · 해야 해요) '지금 가야 해요'를 영어로?", a: "I have to leave now." },
      { q: "(Day 29 · 궁금한 말) '수업은 언제 시작해요?'를 영어로?", a: "When does the class start?" }
    ]
  },
  {
    day: 31,
    title: "~이 있어요 (There is / There are)",
    situation: "근처에 마트나 놀이터가 있는지 묻고, 있다고 알려줘요.",
    words: [
      { en: "there is", pron: "데어 리즈", ko: "~이 있다", zh: "有" },
      { en: "playground", pron: "플레이그라운드", ko: "놀이터", zh: "游乐场" },
      { en: "supermarket", pron: "수퍼마킷", ko: "마트, 슈퍼마켓", zh: "超市" },
      { en: "many", pron: "메니", ko: "많은 (셀 수 있는 것)", zh: "很多" },
      { en: "people", pron: "피플", ko: "사람들", zh: "人们" }
    ],
    sentences: [
      { en: "There is a playground near here.", pron: "데어 리즈 어 플레이그라운드 니어 히어.", ko: "이 근처에 놀이터가 있어요.", kind: "상태", parts: "X:There|L:is|S:a playground|M:near here" },
      { en: "There are many people today.", pron: "데어 라 메니 피플 투데이.", ko: "오늘은 사람이 많아요.", kind: "상태", parts: "X:There|L:are|S:many people|M:today" },
      { en: "Is there a supermarket near here?", pron: "이즈 데어 러 수퍼마킷 니어 히어?", ko: "이 근처에 마트가 있나요?", kind: "상태", parts: "L:Is|X:there|S:a supermarket|M:near here" }
    ],
    challenge: { en: "There aren't many people in the park.", pron: "데어 란트 메니 피플 인 더 파크.", ko: "공원에 사람이 많지 않아요.", kind: "상태", parts: "X:There|L:aren't|S:many people|M:in the park" },
    grammar: "어떤 곳에 무엇이 '있다'고 할 때는 <b>There is</b> + 하나 / <b>There are</b> + 여럿. 여기서 there는 '거기'라는 뜻이 아니라 자리만 채우는 말이에요. <b>상태</b> 틀(is / are)이라서 배운 규칙이 그대로예요 → 아니면 There <b>isn't</b> / <b>aren't</b>, 질문은 <b>Is there</b> ~? / <b>Are there</b> ~? 중국어는 '我有'도 '附近有'도 모두 '有'지만, 영어는 나눠요 → 사람이 가진 것: I <b>have</b> a bike. / 장소에 있는 것: <b>There is</b> a park near here.",
    dialogue: [
      { who: "A", en: "Excuse me. Is ___ a supermarket near here?", answer: "there" },
      { who: "B", en: "Yes, there ___. It's near the station.", answer: "is" },
      { who: "A", en: "Thank you. Is there a ___, too?", answer: "playground" },
      { who: "B", en: "Yes. But there ___ many people today.", answer: "are" },
      { who: "A", en: "Oh, really?", answer: "" },
      { who: "B", en: "Yes. It's the weekend, so there are ___ kids.", answer: "many" }
    ],
    quizLabel: "Day 30 복습 퀴즈",
    quiz: [
      { q: "'바빠서 못 가요'를 영어로?", a: "I can't go because I'm busy." },
      { q: "'아이가 아파서 결석했어요'를 영어로?", a: "She was sick, so she was absent." },
      { q: "한 문장 안에 because와 so를 같이 쓸 수 있을까요?", a: "아니요, 둘 중 하나만 써요" }
    ]
  },
  {
    day: 32,
    title: "얼마예요? 몇 개예요? (How much / How many)",
    situation: "매표소나 가게에서 가격을 묻고, 표를 몇 장 살지 말해요.",
    words: [
      { en: "how much", pron: "하우 머치", ko: "얼마 (가격·양)", zh: "多少（钱）" },
      { en: "how many", pron: "하우 메니", ko: "몇 개, 몇 명", zh: "几个，多少个" },
      { en: "ticket", pron: "티킷", ko: "표", zh: "票" },
      { en: "adult", pron: "어덜트", ko: "어른", zh: "大人" },
      { en: "children", pron: "칠드런", ko: "아이들 (child의 여럿 모양)", zh: "孩子们" }
    ],
    sentences: [
      { en: "How much is this?", pron: "하우 머치 이즈 디스?", ko: "이거 얼마예요?", kind: "상태", parts: "C:How much|L:is|S:this" },
      { en: "How many tickets do you need?", pron: "하우 메니 티킷츠 두 유 니드?", ko: "표 몇 장 필요하세요?", kind: "행동", parts: "O:How many tickets|A:do|S:you|V:need" },
      { en: "Two adults and three children, please.", pron: "투 어덜츠 앤 쓰리 칠드런, 플리즈.", ko: "어른 둘, 아이 셋이요.", kind: "표현", parts: "O:Two adults and three children|X:please" }
    ],
    challenge: { en: "How much is it for children?", pron: "하우 머치 이즈 잇 포 칠드런?", ko: "어린이는 얼마예요?", kind: "상태", parts: "C:How much|L:is|S:it|M:for children" },
    grammar: "하나, 둘 <b>셀 수 있는 것</b>(표, 사람, 사과)은 <b>How many</b> + 여럿 모양(s) → How many ticket<b>s</b>? 가격이나 <b>셀 수 없는 것</b>(돈, 물, 시간)은 <b>How much</b>. 그 뒤는 배운 질문 그대로 붙여요 → How much + <b>is this</b>? (상태) / How many tickets + <b>do you need</b>? (행동). 중국어 '几个 / 多少'는 숫자가 작은지 큰지로 고르지만, 영어는 <b>셀 수 있는지</b>로 골라요. child의 여럿 모양은 <b>children</b>이에요 (childs ❌).",
    dialogue: [
      { who: "A", en: "Hello. How ___ is a ticket?", answer: "much" },
      { who: "B", en: "It's ten dollars for an adult.", answer: "" },
      { who: "A", en: "How much is it for ___?", answer: "children" },
      { who: "B", en: "Five dollars. How ___ tickets do you need?", answer: "many" },
      { who: "A", en: "Two ___ and three children, please.", answer: "adults" },
      { who: "B", en: "Okay. Here are your ___.", answer: "tickets" }
    ],
    quizLabel: "Day 31 복습 퀴즈",
    quiz: [
      { q: "'이 근처에 마트가 있나요?'를 영어로?", a: "Is there a supermarket near here?" },
      { q: "'오늘은 사람이 많아요'를 영어로?", a: "There are many people today." },
      { q: "여럿일 때는 There is일까요, There are일까요?", a: "There are" }
    ]
  },
  {
    day: 33,
    title: "그때 하는 중이었어요 (was / were + ing)",
    situation: "전화를 못 받은 이유를 '그때 ~하고 있었어요'라고 설명해요.",
    words: [
      { en: "then", pron: "덴", ko: "그때", zh: "那时候" },
      { en: "shower", pron: "샤워", ko: "샤워", zh: "淋浴" },
      { en: "phone", pron: "폰", ko: "전화기", zh: "手机" },
      { en: "answer", pron: "앤서", ko: "(전화를) 받다, 대답하다", zh: "接（电话），回答" },
      { en: "laundry", pron: "론드리", ko: "빨래", zh: "洗衣服" }
    ],
    sentences: [
      { en: "I was cooking dinner then.", pron: "아이 워즈 쿠킹 디너 덴.", ko: "그때 저녁을 만들고 있었어요.", kind: "상태 (하는 중)", parts: "S:I|V:was cooking|O:dinner|M:then" },
      { en: "She was sleeping at nine.", pron: "쉬 워즈 슬리핑 앳 나인.", ko: "아이는 9시에 자고 있었어요.", kind: "상태 (하는 중)", parts: "S:She|V:was sleeping|M:at nine" },
      { en: "What were you doing last night?", pron: "왓 워 유 두잉 래스트 나잇?", ko: "어젯밤에 뭐 하고 있었어요?", kind: "상태 (하는 중)", parts: "O:What|A:were|S:you|V:doing|M:last night" }
    ],
    challenge: { en: "Sorry, I was taking a shower.", pron: "쏘리, 아이 워즈 테이킹 어 샤워.", ko: "미안해요, 샤워하고 있었어요.", kind: "상태 (하는 중)", parts: "X:Sorry|S:I|V:was taking|O:a shower" },
    grammar: "지난 어느 순간에 '하고 있던 중'은 <b>was / were + 동사ing</b>. Day 14(am / are / is + ing)를 과거로 옮긴 모양이에요. 지난 <b>상태</b> 틀이라서 아니면 <b>wasn't</b> ~ing, 질문은 <b>Were you</b> ~ing? 두 문장을 비교해 보세요 → I <b>cooked</b> dinner. (저녁을 했어요 — 끝난 일) / I <b>was cooking</b> dinner. (그때 하는 중이었어요) 중국어 '那时候我<b>正在</b>做饭'의 '正在'와 같은 느낌이에요.",
    dialogue: [
      { who: "A", en: "I called you last night. You didn't ___.", answer: "answer" },
      { who: "B", en: "Sorry, I ___ taking a shower.", answer: "was" },
      { who: "A", en: "Oh, I see. What ___ your kids doing?", answer: "were" },
      { who: "B", en: "They were sleeping ___.", answer: "then" },
      { who: "A", en: "At eight? So early!", answer: "" },
      { who: "B", en: "Yes. And I was doing the ___, too.", answer: "laundry" }
    ],
    quizLabel: "Day 32 복습 퀴즈",
    quiz: [
      { q: "'이거 얼마예요?'를 영어로?", a: "How much is this?" },
      { q: "'표 몇 장 필요하세요?'를 영어로?", a: "How many tickets do you need?" },
      { q: "child(아이)의 여럿 모양은?", a: "children" }
    ]
  },
  {
    day: 34,
    title: "비교하기 (-er / more ~ than)",
    situation: "가게에서 두 물건을 비교하면서 골라요.",
    words: [
      { en: "than", pron: "댄", ko: "~보다", zh: "比" },
      { en: "big", pron: "빅", ko: "큰", zh: "大" },
      { en: "cheap", pron: "칩", ko: "싼", zh: "便宜" },
      { en: "expensive", pron: "익스펜시브", ko: "비싼", zh: "贵" },
      { en: "easy", pron: "이지", ko: "쉬운", zh: "容易" }
    ],
    sentences: [
      { en: "This is cheaper than that one.", pron: "디스 이즈 치퍼 댄 댓 원.", ko: "이게 저것보다 싸요.", kind: "상태", parts: "S:This|L:is|C:cheaper|M:than that one" },
      { en: "Korean is easier than English.", pron: "코리언 이즈 이지어 댄 잉글리시.", ko: "한국어가 영어보다 쉬워요.", kind: "상태", parts: "S:Korean|L:is|C:easier|M:than English" },
      { en: "Is this more expensive?", pron: "이즈 디스 모어 익스펜시브?", ko: "이게 더 비싼가요?", kind: "상태", parts: "L:Is|S:this|C:more expensive" }
    ],
    challenge: { en: "I feel much better than yesterday.", pron: "아이 필 머치 베터 댄 예스터데이.", ko: "어제보다 훨씬 나아졌어요.", kind: "행동", parts: "S:I|V:feel|C:much better|M:than yesterday" },
    grammar: "둘을 비교할 때, 짧은 말은 끝에 <b>er</b> → cheap<b>er</b>, bigg<b>er</b>, easi<b>er</b>. 긴 말은 앞에 <b>more</b> → <b>more</b> expensive. 둘을 같이 쓰지 않아요 (more cheaper ❌). 비교 대상 앞에는 <b>than</b>. 중국어는 'A <b>比</b> B 便宜'처럼 比가 가운데 오지만, 영어는 A is cheaper <b>than</b> B — '싸다'를 먼저 말하고 than을 붙여요. 모양이 통째로 바뀌는 말: good → <b>better</b>.",
    dialogue: [
      { who: "A", en: "How much is this bag?", answer: "" },
      { who: "B", en: "Fifty dollars. But that one is ___.", answer: "cheaper" },
      { who: "A", en: "Is that one ___ than this?", answer: "bigger" },
      { who: "B", en: "No. This one is bigger, so it's more ___.", answer: "expensive" },
      { who: "A", en: "I see. Is the small one ___ to use?", answer: "easier" },
      { who: "B", en: "Yes, it's easier ___ the big one.", answer: "than" }
    ],
    quizLabel: "Day 33 복습 퀴즈",
    quiz: [
      { q: "'그때 저녁을 만들고 있었어요'를 영어로?", a: "I was cooking dinner then." },
      { q: "'어젯밤에 뭐 하고 있었어요?'를 영어로?", a: "What were you doing last night?" },
      { q: "'그때 하는 중이었다'는 I cooked일까요, I was cooking일까요?", a: "I was cooking" }
    ]
  },
  {
    day: 35,
    title: "가장 ~해요 (the -est / the most)",
    situation: "외국인 손님에게 가장 좋은 식당, 가장 좋은 계절을 알려줘요.",
    words: [
      { en: "best", pron: "베스트", ko: "가장 좋은", zh: "最好" },
      { en: "favorite", pron: "페이버릿", ko: "가장 좋아하는", zh: "最喜欢的" },
      { en: "food", pron: "푸드", ko: "음식", zh: "食物" },
      { en: "season", pron: "시즌", ko: "계절", zh: "季节" },
      { en: "beautiful", pron: "뷰티풀", ko: "아름다운", zh: "美丽" }
    ],
    sentences: [
      { en: "This is the cheapest one here.", pron: "디스 이즈 더 치피스트 원 히어.", ko: "이게 여기서 제일 싼 거예요.", kind: "상태", parts: "S:This|L:is|C:the cheapest one|M:here" },
      { en: "What is your favorite Korean food?", pron: "왓 이즈 유어 페이버릿 코리언 푸드?", ko: "가장 좋아하는 한국 음식이 뭐예요?", kind: "상태", parts: "C:What|L:is|S:your favorite Korean food" },
      { en: "Fall is the most beautiful season.", pron: "폴 이즈 더 모스트 뷰티풀 시즌.", ko: "가을이 가장 아름다운 계절이에요.", kind: "상태", parts: "S:Fall|L:is|C:the most beautiful season" }
    ],
    challenge: { en: "This is the best restaurant near here.", pron: "디스 이즈 더 베스트 레스토랑 니어 히어.", ko: "여기가 이 근처에서 제일 좋은 식당이에요.", kind: "상태", parts: "S:This|L:is|C:the best restaurant|M:near here" },
    grammar: "셋 이상 중에서 '가장'은 <b>the</b> + 짧은 말 <b>est</b> → the cheap<b>est</b>, the bigg<b>est</b>. 긴 말은 <b>the most</b> → the most beautiful. 앞에 <b>the</b>를 꼭 붙여요. 중국어 '<b>最</b>'와 같아요 (最便宜 = the cheapest). 한 줄로 외우기: good → better → <b>the best</b>. <b>favorite</b>에는 이미 '가장'이라는 뜻이 들어 있어서 most를 붙이지 않아요 (most favorite ❌).",
    dialogue: [
      { who: "A", en: "What is your ___ Korean food?", answer: "favorite" },
      { who: "B", en: "Bibimbap! It's the ___ food for me.", answer: "best" },
      { who: "A", en: "Where can I eat it?", answer: "" },
      { who: "B", en: "There is a good restaurant near here. It's the ___ one, too.", answer: "cheapest" },
      { who: "A", en: "Great. When is the best ___ to visit Korea?", answer: "season" },
      { who: "B", en: "Fall. It's the most ___ season.", answer: "beautiful" }
    ],
    quizLabel: "Day 34 복습 퀴즈",
    quiz: [
      { q: "'이게 저것보다 싸요'를 영어로?", a: "This is cheaper than that one." },
      { q: "'한국어가 영어보다 쉬워요'를 영어로?", a: "Korean is easier than English." },
      { q: "expensive를 '더 비싼'으로 바꾸면?", a: "more expensive" }
    ]
  },
  {
    day: 36,
    title: "~하는 게 좋겠어요 (should / shouldn't)",
    situation: "아픈 친구에게 쉬라고 부드럽게 권해요.",
    words: [
      { en: "should", pron: "슈드", ko: "~하는 게 좋다", zh: "应该，最好" },
      { en: "rest", pron: "레스트", ko: "쉬다", zh: "休息" },
      { en: "medicine", pron: "메디슨", ko: "약", zh: "药" },
      { en: "doctor", pron: "닥터", ko: "의사", zh: "医生" },
      { en: "wear", pron: "웨어", ko: "입다", zh: "穿" }
    ],
    sentences: [
      { en: "You should rest at home.", pron: "유 슈드 레스트 앳 홈.", ko: "집에서 쉬는 게 좋겠어요.", kind: "행동", parts: "S:You|A:should|V:rest|M:at home" },
      { en: "She should see a doctor.", pron: "쉬 슈드 씨 어 닥터.", ko: "아이는 병원에 가 보는 게 좋겠어요.", kind: "행동", parts: "S:She|A:should|V:see|O:a doctor" },
      { en: "You shouldn't go out today.", pron: "유 슈든트 고 아웃 투데이.", ko: "오늘은 나가지 않는 게 좋겠어요.", kind: "행동", parts: "S:You|A:shouldn't|V:go out|M:today" }
    ],
    challenge: { en: "Should I take this medicine after lunch?", pron: "슈드 아이 테이크 디스 메디슨 애프터 런치?", ko: "이 약은 점심 먹고 먹을까요?", kind: "행동", parts: "A:Should|S:I|V:take|O:this medicine|M:after lunch" },
    grammar: "<b>should</b>는 will, can과 같은 '도우미'예요 → 뒤에는 <b>원래 모양</b>, She여도 s를 안 붙여요 (She should <b>see</b> ⭕ / She should sees ❌). 뜻은 부드러운 조언 '~하는 게 좋겠어요'. 꼭 해야 하는 <b>have to</b>보다 약해요. 아니면 <b>shouldn't</b>(슈든트), 질문은 <b>Should I</b> ~? (제가 ~할까요?) '병원에 가다'는 영어로 <b>see a doctor</b>(의사를 만나다)라고 말해요.",
    dialogue: [
      { who: "A", en: "You look sick. You ___ see a doctor.", answer: "should" },
      { who: "B", en: "I know. But I have to work today.", answer: "" },
      { who: "A", en: "No, you ___ go to work.", answer: "shouldn't" },
      { who: "B", en: "Okay. Should I take some ___?", answer: "medicine" },
      { who: "A", en: "Yes. And you should ___ at home.", answer: "rest" },
      { who: "B", en: "Thank you. I will ___ a warm jacket, too.", answer: "wear" }
    ],
    quizLabel: "Day 35 복습 퀴즈",
    quiz: [
      { q: "'이게 여기서 제일 싼 거예요'를 영어로?", a: "This is the cheapest one here." },
      { q: "'가장 좋아하는 한국 음식이 뭐예요?'를 영어로?", a: "What is your favorite Korean food?" },
      { q: "good의 '가장' 모양은?", a: "the best (good → better → the best)" }
    ]
  },
  {
    day: 37,
    title: "같이 해요 (Let's / How about ~?)",
    situation: "친구에게 점심을 같이 먹자고 하고, 어떻게 갈지 정해요.",
    words: [
      { en: "let's", pron: "렛츠", ko: "~합시다, ~해요", zh: "我们…吧" },
      { en: "idea", pron: "아이디어", ko: "생각, 아이디어", zh: "主意" },
      { en: "walk", pron: "워크", ko: "걷다", zh: "走路" },
      { en: "bus", pron: "버스", ko: "버스", zh: "公交车" },
      { en: "instead", pron: "인스테드", ko: "대신에", zh: "代替，改为" }
    ],
    sentences: [
      { en: "Let's take the bus today.", pron: "렛츠 테이크 더 버스 투데이.", ko: "오늘은 버스 타요.", kind: "행동 (같이 하기)", parts: "X:Let's|V:take|O:the bus|M:today" },
      { en: "How about walking in the park?", pron: "하우 어바웃 워킹 인 더 파크?", ko: "공원에서 걷는 거 어때요?", kind: "표현", parts: "X:How about|O:walking in the park" },
      { en: "That's a good idea.", pron: "댓츠 어 굿 아이디어.", ko: "좋은 생각이에요.", kind: "상태", parts: "S:That|L:'s|C:a good idea" }
    ],
    challenge: { en: "It's far. Let's take the bus instead.", pron: "잇츠 파. 렛츠 테이크 더 버스 인스테드.", ko: "멀어요. 대신 버스 타요.", kind: "상태 + 행동 (같이 하기)", parts: "S:It|L:'s|C:far|X:Let's|V:take|O:the bus|M:instead" },
    grammar: "같이 하자고 할 때는 <b>Let's + 원래 모양</b> (중국어 '我们…<b>吧</b>'). 하지 말자는 <b>Let's not</b> → Let's not walk. '어때요?' 하고 물을 때는 <b>How about</b> + 물건 / 동사<b>ing</b> → How about lunch? / How about walk<b>ing</b>? 대답은 <b>That's a good idea.</b> / <b>Sounds good.</b>(좋아요) / <b>Sorry, I can't.</b> Let's는 상태·행동을 고를 필요 없이 바로 동사를 붙이면 돼서 쉬워요.",
    dialogue: [
      { who: "A", en: "How ___ lunch together?", answer: "about" },
      { who: "B", en: "That's a good ___.", answer: "idea" },
      { who: "A", en: "The restaurant is near the park. Let's ___.", answer: "walk" },
      { who: "B", en: "Hmm, it's a little far. Let's take the ___ instead.", answer: "bus" },
      { who: "A", en: "Okay. And how about ___ in the park after lunch?", answer: "walking" },
      { who: "B", en: "Sounds good. ___ go!", answer: "Let's" }
    ],
    quizLabel: "Day 36 복습 퀴즈",
    quiz: [
      { q: "'집에서 쉬는 게 좋겠어요'를 영어로?", a: "You should rest at home." },
      { q: "'오늘은 나가지 않는 게 좋겠어요'를 영어로?", a: "You shouldn't go out today." },
      { q: "She should 뒤에는 see일까요, sees일까요?", a: "see (She should see a doctor.)" }
    ]
  },
  {
    day: 38,
    title: "~할 때, ~하면 (when / if)",
    situation: "내일 약속을 정하면서 '도착하면', '비가 오면'을 말해요.",
    words: [
      { en: "if", pron: "이프", ko: "만약 ~하면", zh: "如果" },
      { en: "rain", pron: "레인", ko: "비가 오다", zh: "下雨" },
      { en: "free", pron: "프리", ko: "한가한, 무료의", zh: "有空，免费" },
      { en: "arrive", pron: "어라이브", ko: "도착하다", zh: "到达" },
      { en: "text", pron: "텍스트", ko: "문자를 보내다", zh: "发短信" }
    ],
    sentences: [
      { en: "Call me when you arrive.", pron: "콜 미 웬 유 어라이브.", ko: "도착하면 전화 주세요.", kind: "행동 (시키기)", parts: "V:Call|O:me|J:when|S:you|V:arrive" },
      { en: "If it rains, we will stay home.", pron: "이프 잇 레인즈, 위 윌 스테이 홈.", ko: "비가 오면 집에 있을 거예요.", kind: "행동", parts: "J:If|S:it|V:rains|S:we|A:will|V:stay|M:home" },
      { en: "Text me if you are free.", pron: "텍스트 미 이프 유 아 프리.", ko: "시간 되면 문자 주세요.", kind: "행동 (시키기) + 상태", parts: "V:Text|O:me|J:if|S:you|L:are|C:free" }
    ],
    challenge: { en: "When I was young, I lived in China.", pron: "웬 아이 워즈 영, 아이 리브드 인 차이나.", ko: "어렸을 때 저는 중국에 살았어요.", kind: "상태 + 행동", parts: "J:When|S:I|L:was|C:young|S:I|V:lived|M:in China" },
    grammar: "<b>when + 문장</b> = ~할 때 / <b>if + 문장</b> = ~하면. because처럼 뒤에 배운 문장을 그대로 붙여요. <b>조심!</b> when / if 안에서는 앞으로의 일이어도 <b>will을 쓰지 않아요</b> → If it <b>rains</b> ⭕ / If it will rain ❌. will은 다른 쪽 문장에만 써요 → If it rains, we <b>will</b> stay home. 중국어 '…<b>的时候</b>'는 문장 뒤에 붙지만, 영어 <b>when</b>은 문장 <b>앞</b>에 와요.",
    dialogue: [
      { who: "A", en: "Are you coming to the park tomorrow?", answer: "" },
      { who: "B", en: "Yes, ___ it doesn't rain.", answer: "if" },
      { who: "A", en: "Good. Text me ___ you arrive.", answer: "when" },
      { who: "B", en: "Okay. If it ___, let's meet at the cafe.", answer: "rains" },
      { who: "A", en: "Good idea. Are you ___ after that?", answer: "free" },
      { who: "B", en: "Yes. I will ___ you tomorrow morning.", answer: "text" }
    ],
    quizLabel: "Day 37 복습 퀴즈",
    quiz: [
      { q: "'오늘은 버스 타요'를 영어로?", a: "Let's take the bus today." },
      { q: "'공원에서 걷는 거 어때요?'를 영어로?", a: "How about walking in the park?" },
      { q: "How about 뒤에 동사가 오면 어떤 모양일까요?", a: "ing 모양 (How about walking?)" }
    ]
  },
  {
    day: 39,
    title: "해 본 적 있어요? (Have you ever ~?)",
    situation: "외국인 손님에게 제주도에 가 봤는지, 한국 음식을 먹어 봤는지 물어봐요.",
    words: [
      { en: "ever", pron: "에버", ko: "(지금까지) 한 번이라도", zh: "曾经" },
      { en: "never", pron: "네버", ko: "한 번도 ~않다", zh: "从来没" },
      { en: "been", pron: "빈", ko: "be의 과거분사 (가 본 적 있다)", zh: "去过" },
      { en: "before", pron: "비포", ko: "전에", zh: "以前" },
      { en: "twice", pron: "트와이스", ko: "두 번", zh: "两次" }
    ],
    sentences: [
      { en: "Have you ever been to Jeju?", pron: "해브 유 에버 빈 투 제주?", ko: "제주도에 가 본 적 있어요?", kind: "have + 과거분사", parts: "A:Have|S:you|M:ever|V:been|M:to Jeju" },
      { en: "I have been there twice.", pron: "아이 해브 빈 데어 트와이스.", ko: "거기 두 번 가 봤어요.", kind: "have + 과거분사", parts: "S:I|V:have been|M:there|M:twice" },
      { en: "I have never tried it before.", pron: "아이 해브 네버 트라이드 잇 비포.", ko: "전에 한 번도 안 먹어 봤어요.", kind: "have + 과거분사", parts: "S:I|A:have|M:never|V:tried|O:it|M:before" }
    ],
    challenge: { en: "Have you ever tried spicy Korean food?", pron: "해브 유 에버 트라이드 스파이시 코리언 푸드?", ko: "매운 한국 음식 먹어 본 적 있어요?", kind: "have + 과거분사", parts: "A:Have|S:you|M:ever|V:tried|O:spicy Korean food" },
    grammar: "지금까지의 <b>경험</b>은 <b>have + 과거분사</b>. 과거분사(p.p.)는 동사의 세 가지 모양(원형 - 과거 - 과거분사) 중 마지막 모양이에요 → be - was - <b>been</b> / try - tried - <b>tried</b>. 중국어 '<b>过</b>'와 같아요 → 去<b>过</b> = have <b>been</b> to / 吃<b>过</b> = have <b>tried</b>. 질문은 <b>Have you ever</b> ~? 대답은 Yes, I have. / No, I haven't. 한 번도 없으면 <b>never</b>. She면 <b>has</b>. <b>조심!</b> '언제'였는지(yesterday, last year)를 말할 때는 Day 19의 과거로 말해요 → I <b>went</b> to Jeju last year ⭕ / I have been to Jeju last year ❌. 오늘은 맛보기라서 been과 tried 두 개만 입에 붙이면 충분해요.",
    dialogue: [
      { who: "A", en: "Have you ___ been to Jeju?", answer: "ever" },
      { who: "B", en: "Yes, I ___. I have been there twice.", answer: "have" },
      { who: "A", en: "Wow. I have ___ been there.", answer: "never" },
      { who: "B", en: "You should go. It's beautiful.", answer: "" },
      { who: "A", en: "Have you tried the food there ___?", answer: "before" },
      { who: "B", en: "Yes. I have ___ the black pork. It's the best!", answer: "tried" }
    ],
    quizLabel: "Day 38 복습 퀴즈",
    quiz: [
      { q: "'도착하면 전화 주세요'를 영어로?", a: "Call me when you arrive." },
      { q: "'비가 오면 집에 있을 거예요'를 영어로?", a: "If it rains, we will stay home." },
      { q: "if 뒤 문장에 will을 쓸까요?", a: "안 써요 (If it rains ⭕ / If it will rain ❌)" }
    ]
  },
  {
    day: 40,
    title: "길게 이어 말하기 (and / but / also) + Day 31~39 총정리",
    situation: "\"사는 동네를 소개해 주세요\"에 서너 문장으로 대답해요. (말하기 시험 맛보기)",
    words: [
      { en: "also", pron: "올소", ko: "또한, ~도", zh: "也" },
      { en: "neighborhood", pron: "네이버후드", ko: "동네", zh: "街区，小区一带" },
      { en: "quiet", pron: "콰이엇", ko: "조용한", zh: "安静" },
      { en: "convenient", pron: "컨비니언트", ko: "편리한", zh: "方便" },
      { en: "love", pron: "러브", ko: "아주 좋아하다", zh: "很喜欢，爱" }
    ],
    sentences: [
      { en: "My neighborhood is quiet and convenient.", pron: "마이 네이버후드 이즈 콰이엇 앤 컨비니언트.", ko: "우리 동네는 조용하고 편리해요.", kind: "상태", parts: "S:My neighborhood|L:is|C:quiet and convenient" },
      { en: "There is also a big park.", pron: "데어 리즈 올소 어 빅 파크.", ko: "큰 공원도 있어요.", kind: "상태", parts: "X:There|L:is|M:also|S:a big park" },
      { en: "It's small, but I love it.", pron: "잇츠 스몰, 벗 아이 러브 잇.", ko: "작지만 저는 아주 좋아해요.", kind: "상태 + 행동", parts: "S:It|L:'s|C:small|J:but|S:I|V:love|O:it" }
    ],
    challenge: { en: "If you visit Seoul, you should come here.", pron: "이프 유 비짓 서울, 유 슈드 컴 히어.", ko: "서울에 오시면 여기 꼭 와 보세요.", kind: "행동", parts: "J:If|S:you|V:visit|O:Seoul|S:you|A:should|V:come|M:here" },
    grammar: "말하기 시험은 한 문장으로 끝내지 않고 <b>서너 문장을 이어서</b> 말하면 점수가 올라가요. 순서를 정해 두면 쉬워요 → ① 한 줄 대답 (It's quiet <b>and</b> convenient.) ② 무엇이 있는지 (There is <b>also</b> ~) ③ 아쉬운 점과 좋은 점 (~, <b>but</b> I love it.) ④ 권하기 (You should ~). <b>also</b>는 be동사 뒤, 일반동사 앞에 넣어요 → There is <b>also</b> a park. / I <b>also</b> like it.<br><b>한눈에 정리 (Day 31~39)</b> — 있어요: There is / are · 얼마·몇 개: How much / How many · 그때 하는 중: was / were + ing · 비교: -er / more ~ than · 가장: the -est / the most · 권하기: should · 같이 하기: Let's / How about ~ing · 때·조건: when / if (안에 will ❌) · 경험: have been / Have you ever ~?",
    dialogue: [
      { who: "A", en: "Tell me about your ___.", answer: "neighborhood" },
      { who: "B", en: "It's quiet ___ convenient.", answer: "and" },
      { who: "A", en: "Is there a park near your home?", answer: "" },
      { who: "B", en: "Yes. There is ___ a big supermarket.", answer: "also" },
      { who: "A", en: "Sounds nice. Do you like living there?", answer: "" },
      { who: "B", en: "Yes. It's small, ___ I love it.", answer: "but" }
    ],
    quizLabel: "Day 31~39 총복습 퀴즈",
    quiz: [
      { q: "(Day 31 · 있어요) '이 근처에 마트가 있나요?'를 영어로?", a: "Is there a supermarket near here?" },
      { q: "(Day 32 · 얼마) '이거 얼마예요?'를 영어로?", a: "How much is this?" },
      { q: "(Day 34 · 비교) '한국어가 영어보다 쉬워요'를 영어로?", a: "Korean is easier than English." },
      { q: "(Day 36 · 권하기) '집에서 쉬는 게 좋겠어요'를 영어로?", a: "You should rest at home." },
      { q: "(Day 38 · 때) '도착하면 전화 주세요'를 영어로?", a: "Call me when you arrive." },
      { q: "(Day 39 · 경험) '제주도에 가 본 적 있어요?'를 영어로?", a: "Have you ever been to Jeju?" }
    ]
  },
  {
    day: 41,
    title: "언제? 시간 앞에 붙이는 말 (at / on / in)",
    situation: "가게 여는 시간, 만날 요일을 정확하게 말해요.",
    words: [
      { en: "o'clock", pron: "어클락", ko: "~시 (정각)", zh: "点（钟）" },
      { en: "Monday", pron: "먼데이", ko: "월요일", zh: "星期一" },
      { en: "December", pron: "디셈버", ko: "12월", zh: "十二月" },
      { en: "afternoon", pron: "애프터눈", ko: "오후", zh: "下午" },
      { en: "open", pron: "오픈", ko: "(문을) 열다", zh: "开门" }
    ],
    sentences: [
      { en: "The class starts at nine o'clock.", pron: "더 클래스 스타츠 앳 나인 어클락.", ko: "수업은 9시에 시작해요.", kind: "행동", parts: "S:The class|V:starts|M:at nine o'clock" },
      { en: "I'm free on Monday afternoon.", pron: "아임 프리 온 먼데이 애프터눈.", ko: "월요일 오후에 시간 돼요.", kind: "상태", parts: "S:I|L:'m|C:free|M:on Monday afternoon" },
      { en: "It's very cold in December.", pron: "잇츠 베리 콜드 인 디셈버.", ko: "12월에는 아주 추워요.", kind: "상태", parts: "S:It|L:'s|C:very cold|M:in December" }
    ],
    challenge: { en: "The shop opens at ten in the morning.", pron: "더 샵 오픈즈 앳 텐 인 더 모닝.", ko: "그 가게는 오전 10시에 열어요.", kind: "행동", parts: "S:The shop|V:opens|M:at ten|M:in the morning" },
    grammar: "시간 앞에 붙이는 말은 <b>시간의 크기</b>로 골라요. 점처럼 딱 한 순간(시각) → <b>at</b> nine o'clock. 하루(요일·날짜) → <b>on</b> Monday. 긴 기간(달·계절·해, 오전·오후) → <b>in</b> December, <b>in</b> the morning. 예외 하나: 밤은 <b>at</b> night. 중국어는 '星期一我有空'처럼 아무것도 안 붙이지만, 영어는 꼭 붙여요. 단, <b>today / tomorrow / yesterday / this / next / last</b> 앞에는 안 붙여요 → See you <b>next week</b>. ⭕ / on next week ❌",
    dialogue: [
      { who: "A", en: "When does the shop ___?", answer: "open" },
      { who: "B", en: "It opens ___ ten o'clock.", answer: "at" },
      { who: "A", en: "Are you free ___ Monday?", answer: "on" },
      { who: "B", en: "Yes, I'm free in the ___.", answer: "afternoon" },
      { who: "A", en: "Good. Is it cold here ___ December?", answer: "in" },
      { who: "B", en: "Yes, very cold. You should wear a warm jacket.", answer: "" }
    ],
    quizLabel: "Day 40 복습 퀴즈",
    quiz: [
      { q: "'우리 동네는 조용하고 편리해요'를 영어로?", a: "My neighborhood is quiet and convenient." },
      { q: "'작지만 저는 아주 좋아해요'를 영어로?", a: "It's small, but I love it." },
      { q: "There is ( ) a big park. — also는 is 앞일까요, 뒤일까요?", a: "뒤 (There is also a big park.)" }
    ]
  },
  {
    day: 42,
    title: "어디? 장소 앞에 붙이는 말 (in / on / at / next to)",
    situation: "화장실, 카페, 은행이 어디 있는지 외국인에게 알려줘요.",
    words: [
      { en: "next to", pron: "넥스 투", ko: "~ 옆에", zh: "在…旁边" },
      { en: "behind", pron: "비하인드", ko: "~ 뒤에", zh: "在…后面" },
      { en: "between", pron: "비트윈", ko: "~ 사이에", zh: "在…之间" },
      { en: "floor", pron: "플로어", ko: "층", zh: "楼，层" },
      { en: "exit", pron: "엑싯", ko: "출구", zh: "出口" }
    ],
    sentences: [
      { en: "The restroom is on the second floor.", pron: "더 레스트룸 이즈 온 더 세컨드 플로어.", ko: "화장실은 2층에 있어요.", kind: "상태", parts: "S:The restroom|L:is|C:on the second floor" },
      { en: "The cafe is next to the station.", pron: "더 카페 이즈 넥스 투 더 스테이션.", ko: "카페는 역 옆에 있어요.", kind: "상태", parts: "S:The cafe|L:is|C:next to the station" },
      { en: "It's between the bank and the park.", pron: "잇츠 비트윈 더 뱅크 앤 더 파크.", ko: "은행과 공원 사이에 있어요.", kind: "상태", parts: "S:It|L:'s|C:between the bank and the park" }
    ],
    challenge: { en: "Take exit three. It's behind the station.", pron: "테이크 엑싯 쓰리. 잇츠 비하인드 더 스테이션.", ko: "3번 출구로 나가세요. 역 뒤에 있어요.", kind: "행동 (시키기) + 상태", parts: "V:Take|O:exit three|S:It|L:'s|C:behind the station" },
    grammar: "장소도 <b>크기와 모양</b>으로 골라요. 점처럼 콕 집은 곳 → <b>at</b> the station, <b>at</b> school. 닿아 있는 면·층 → <b>on</b> the table, <b>on</b> the second floor. 안쪽 → <b>in</b> the park, <b>in</b> Seoul. 그리고 위치 말: <b>next to</b>(옆), <b>behind</b>(뒤), <b>in front of</b>(앞), <b>between</b> A <b>and</b> B(사이). 중국어는 '在车站<b>旁边</b>'처럼 장소를 먼저 말하지만, 영어는 <b>위치 말이 먼저</b> 나와요 → <b>next to</b> the station.",
    dialogue: [
      { who: "A", en: "Excuse me. Where is the restroom?", answer: "" },
      { who: "B", en: "It's ___ the second floor.", answer: "on" },
      { who: "A", en: "Thank you. Is there a cafe ___ this building?", answer: "in" },
      { who: "B", en: "No. But there is one ___ to the station.", answer: "next" },
      { who: "A", en: "Which ___ should I take?", answer: "exit" },
      { who: "B", en: "Take exit three. It's ___ the bank and the park.", answer: "between" }
    ],
    quizLabel: "Day 41 복습 퀴즈",
    quiz: [
      { q: "'수업은 9시에 시작해요'를 영어로?", a: "The class starts at nine o'clock." },
      { q: "'12월에는 아주 추워요'를 영어로?", a: "It's very cold in December." },
      { q: "요일(Monday) 앞에는 at / on / in 중 무엇을 붙일까요?", a: "on (on Monday)" }
    ]
  },
  {
    day: 43,
    title: "~하려고, ~하러 (to + 동사)",
    situation: "\"왜 한국에 왔어요?\" \"왜 영어를 배워요?\"에 짧게 대답해요.",
    words: [
      { en: "come", pron: "컴", ko: "오다 (과거: came 케임)", zh: "来" },
      { en: "practice", pron: "프랙티스", ko: "연습하다", zh: "练习" },
      { en: "use", pron: "유즈", ko: "쓰다, 사용하다", zh: "用" },
      { en: "save", pron: "세이브", ko: "모으다, 아끼다", zh: "存，省" },
      { en: "money", pron: "머니", ko: "돈", zh: "钱" }
    ],
    sentences: [
      { en: "I came to Korea to study.", pron: "아이 케임 투 코리아 투 스터디.", ko: "공부하러 한국에 왔어요.", kind: "행동", parts: "S:I|V:came|M:to Korea|M:to study" },
      { en: "I use this app to practice English.", pron: "아이 유즈 디스 앱 투 프랙티스 잉글리시.", ko: "영어 연습하려고 이 앱을 써요.", kind: "행동", parts: "S:I|V:use|O:this app|M:to practice English" },
      { en: "We are saving money to travel.", pron: "위 아 세이빙 머니 투 트래블.", ko: "여행하려고 돈을 모으고 있어요.", kind: "상태 (하는 중)", parts: "S:We|V:are saving|O:money|M:to travel" }
    ],
    challenge: { en: "I wake up early to make breakfast.", pron: "아이 웨이크 업 얼리 투 메이크 브렉퍼스트.", ko: "아침밥을 하려고 일찍 일어나요.", kind: "행동", parts: "S:I|V:wake up|M:early|M:to make breakfast" },
    grammar: "왜 하는지(목적)는 문장 뒤에 <b>to + 원래 모양</b>을 붙이기만 하면 돼요 = '~하려고, ~하러'. want <b>to</b>의 to와 같은 모양이에요. because로 길게 말하던 것을 짧게 줄일 수 있어요 → I study English <b>because I want to</b> travel. = I study English <b>to</b> travel. 중국어는 '我来韩国学习'처럼 동사 두 개를 그냥 이어 말하지만, 영어는 두 번째 동사 앞에 <b>to가 꼭</b> 있어야 해요 → I came to Korea study ❌ / I came to Korea <b>to</b> study ⭕",
    dialogue: [
      { who: "A", en: "Why did you come to Korea?", answer: "" },
      { who: "B", en: "I came here ___ study.", answer: "to" },
      { who: "A", en: "I see. How do you ___ English?", answer: "practice" },
      { who: "B", en: "I ___ this app to practice every day.", answer: "use" },
      { who: "A", en: "Good! Why are you ___ English?", answer: "learning" },
      { who: "B", en: "To travel. We are saving ___ to travel.", answer: "money" }
    ],
    quizLabel: "Day 42 복습 퀴즈",
    quiz: [
      { q: "'화장실은 2층에 있어요'를 영어로?", a: "The restroom is on the second floor." },
      { q: "'카페는 역 옆에 있어요'를 영어로?", a: "The cafe is next to the station." },
      { q: "'A와 B 사이에'를 영어로?", a: "between A and B" }
    ]
  },
  {
    day: 44,
    title: "좋아하는 일 말하기 (like / enjoy + ing)",
    situation: "취미가 뭐냐는 질문에 대답하고, 상대에게도 물어봐요.",
    words: [
      { en: "enjoy", pron: "인조이", ko: "즐기다", zh: "喜欢，享受" },
      { en: "hobby", pron: "하비", ko: "취미", zh: "爱好" },
      { en: "hiking", pron: "하이킹", ko: "등산", zh: "爬山" },
      { en: "photo", pron: "포토", ko: "사진", zh: "照片" },
      { en: "free time", pron: "프리 타임", ko: "여가 시간", zh: "空闲时间" }
    ],
    sentences: [
      { en: "I enjoy cooking for my family.", pron: "아이 인조이 쿠킹 포 마이 패밀리.", ko: "저는 가족을 위해 요리하는 걸 즐겨요.", kind: "행동", parts: "S:I|V:enjoy|O:cooking|M:for my family" },
      { en: "My daughter likes reading books.", pron: "마이 도터 라익스 리딩 북스.", ko: "딸은 책 읽는 걸 좋아해요.", kind: "행동", parts: "S:My daughter|V:likes|O:reading books" },
      { en: "My hobby is taking photos.", pron: "마이 하비 이즈 테이킹 포토즈.", ko: "제 취미는 사진 찍기예요.", kind: "상태", parts: "S:My hobby|L:is|C:taking photos" }
    ],
    challenge: { en: "What do you do in your free time?", pron: "왓 두 유 두 인 유어 프리 타임?", ko: "여가 시간에 뭐 하세요?", kind: "행동", parts: "O:What|A:do|S:you|V:do|M:in your free time" },
    grammar: "좋아하는 '일'을 말할 때는 동사에 <b>ing</b>를 붙여서 물건처럼 만들어요 → cook(요리하다) → cook<b>ing</b>(요리하는 것). <b>like</b>는 둘 다 돼요 (like cooking = like to cook). <b>enjoy</b>는 <b>ing만</b> 돼요 → enjoy cooking ⭕ / enjoy to cook ❌. '제 취미는 ~'도 My hobby is + <b>ing</b>. Day 14의 ing(하는 중)와 모양은 같지만, 앞에 am / are / is가 없으면 '~하는 것'이라는 뜻이에요. 중국어는 '我喜欢<b>做饭</b>'처럼 동사를 그대로 쓰지만, 영어는 모양을 바꿔야 해요.",
    dialogue: [
      { who: "A", en: "What do you do in your free ___?", answer: "time" },
      { who: "B", en: "I ___ cooking for my family.", answer: "enjoy" },
      { who: "A", en: "Nice. Do you have a ___?", answer: "hobby" },
      { who: "B", en: "Yes. My hobby is taking ___.", answer: "photos" },
      { who: "A", en: "Cool! Do you like hiking, too?", answer: "" },
      { who: "B", en: "Yes, I like ___. But my kids don't.", answer: "hiking" }
    ],
    quizLabel: "Day 43 복습 퀴즈",
    quiz: [
      { q: "'공부하러 한국에 왔어요'를 영어로?", a: "I came to Korea to study." },
      { q: "'여행하려고 돈을 모으고 있어요'를 영어로?", a: "We are saving money to travel." },
      { q: "I came to Korea ( ) study. 빈칸에 들어갈 말은?", a: "to" }
    ]
  },
  {
    day: 45,
    title: "쭉 ~해 왔어요 (have + 과거분사 + for / since)",
    situation: "\"여기 얼마나 사셨어요?\"라는 질문에 대답해요.",
    words: [
      { en: "for", pron: "포", ko: "~ 동안", zh: "（持续）…了" },
      { en: "since", pron: "신스", ko: "~부터 (지금까지)", zh: "从…以来" },
      { en: "long", pron: "롱", ko: "긴, 오래", zh: "长，久" },
      { en: "married", pron: "매리드", ko: "결혼한", zh: "已婚" },
      { en: "month", pron: "먼스", ko: "달, 개월", zh: "月" }
    ],
    sentences: [
      { en: "I have lived here for ten years.", pron: "아이 해브 리브드 히어 포 텐 이어즈.", ko: "여기서 10년째 살고 있어요.", kind: "have + 과거분사", parts: "S:I|V:have lived|M:here|M:for ten years" },
      { en: "How long have you lived here?", pron: "하우 롱 해브 유 리브드 히어?", ko: "여기 얼마나 사셨어요?", kind: "have + 과거분사", parts: "M:How long|A:have|S:you|V:lived|M:here" },
      { en: "I have studied English since October.", pron: "아이 해브 스터디드 잉글리시 신스 악토버.", ko: "10월부터 영어를 공부하고 있어요.", kind: "have + 과거분사", parts: "S:I|V:have studied|O:English|M:since October" }
    ],
    challenge: { en: "We have been married for a long time.", pron: "위 해브 빈 매리드 포 어 롱 타임.", ko: "우리는 결혼한 지 오래됐어요.", kind: "have + 과거분사", parts: "S:We|V:have been|C:married|M:for a long time" },
    grammar: "예전에 시작해서 <b>지금도 계속</b>되는 일은 <b>have + 과거분사</b>. Day 39(경험)와 같은 모양이에요. 뒤에 <b>for</b> + 기간(for ten years, for two months) 또는 <b>since</b> + 시작한 때(since October, since 2020)를 붙여요. 두 문장을 비교해 보세요 → I <b>lived</b> in China. (예전에 살았어요 — 지금은 아님) / I <b>have lived</b> in Korea for ten years. (지금도 살고 있어요) 중국어 '我在韩国住了十年<b>了</b>'의 마지막 '了'와 같은 느낌이에요. 숫자는 내 상황에 맞게 바꿔서 말해 보세요.",
    dialogue: [
      { who: "A", en: "How ___ have you lived here?", answer: "long" },
      { who: "B", en: "I have lived here ___ ten years.", answer: "for" },
      { who: "A", en: "Wow. Your Korean is very good.", answer: "" },
      { who: "B", en: "Thank you. I have studied English ___ October, too.", answer: "since" },
      { who: "A", en: "Great! Is your husband Korean?", answer: "" },
      { who: "B", en: "Yes. We have been ___ for a long time.", answer: "married" }
    ],
    quizLabel: "Day 44 복습 퀴즈",
    quiz: [
      { q: "'저는 가족을 위해 요리하는 걸 즐겨요'를 영어로?", a: "I enjoy cooking for my family." },
      { q: "'제 취미는 사진 찍기예요'를 영어로?", a: "My hobby is taking photos." },
      { q: "enjoy 뒤에는 to cook일까요, cooking일까요?", a: "cooking (enjoy는 ing만)" }
    ]
  },
  {
    day: 46,
    title: "벌써 했어요 / 아직 안 했어요 (already / yet)",
    situation: "밥을 먹었는지, 숙제를 다 했는지 묻고 대답해요.",
    words: [
      { en: "yet", pron: "옛", ko: "아직 (부정·질문에서)", zh: "还（没）" },
      { en: "done", pron: "던", ko: "do의 과거분사", zh: "做完了" },
      { en: "eaten", pron: "이튼", ko: "eat의 과거분사", zh: "吃了" },
      { en: "lost", pron: "로스트", ko: "잃어버렸다 (lose의 과거분사)", zh: "丢了" },
      { en: "wallet", pron: "월릿", ko: "지갑", zh: "钱包" }
    ],
    sentences: [
      { en: "I have already eaten lunch.", pron: "아이 해브 올레디 이튼 런치.", ko: "이미 점심 먹었어요.", kind: "have + 과거분사", parts: "S:I|A:have|M:already|V:eaten|O:lunch" },
      { en: "She hasn't done her homework yet.", pron: "쉬 해즌트 던 허 홈워크 옛.", ko: "아이가 아직 숙제를 안 했어요.", kind: "have + 과거분사", parts: "S:She|A:hasn't|V:done|O:her homework|M:yet" },
      { en: "Have you finished yet?", pron: "해브 유 피니시트 옛?", ko: "다 끝났어요?", kind: "have + 과거분사", parts: "A:Have|S:you|V:finished|M:yet" }
    ],
    challenge: { en: "Oh no, I have lost my wallet.", pron: "오 노, 아이 해브 로스트 마이 월릿.", ko: "어떡해, 지갑을 잃어버렸어요.", kind: "have + 과거분사", parts: "X:Oh no|S:I|V:have lost|O:my wallet" },
    grammar: "방금 끝났거나 아직 안 끝난 일도 <b>have + 과거분사</b>예요. <b>already</b>(이미)는 have 바로 뒤 → I have <b>already</b> eaten. <b>yet</b>(아직)은 부정문·질문의 <b>맨 끝</b> → She hasn't done it <b>yet</b>. 중국어 '<b>已经</b>…了 / <b>还没</b>…'와 같아요. 과거분사 세 개만 외워요 (원형 - 과거 - 과거분사): do - did - <b>done</b> / eat - ate - <b>eaten</b> / lose - lost - <b>lost</b>. 일상에서는 I already ate.처럼 그냥 과거로 말해도 다 통하니까 틀릴까 봐 겁내지 않아도 돼요.",
    dialogue: [
      { who: "A", en: "Have you eaten lunch ___?", answer: "yet" },
      { who: "B", en: "Yes, I have ___ eaten.", answer: "already" },
      { who: "A", en: "Has your daughter ___ her homework?", answer: "done" },
      { who: "B", en: "No, she ___ done it yet.", answer: "hasn't" },
      { who: "A", en: "Oh. Are you okay? You look worried.", answer: "" },
      { who: "B", en: "I have ___ my wallet.", answer: "lost" }
    ],
    quizLabel: "Day 45 복습 퀴즈",
    quiz: [
      { q: "'여기서 10년째 살고 있어요'를 영어로?", a: "I have lived here for ten years." },
      { q: "'여기 얼마나 사셨어요?'를 영어로?", a: "How long have you lived here?" },
      { q: "'10월부터'는 for October일까요, since October일까요?", a: "since October (시작한 때는 since)" }
    ]
  },
  {
    day: 47,
    title: "~되었어요, ~로 만들어요 (be + 과거분사)",
    situation: "궁이 언제 지어졌는지, 떡이 무엇으로 만들어지는지 설명해요. (관광 안내)",
    words: [
      { en: "built", pron: "빌트", ko: "지어진 (build의 과거분사)", zh: "建造的" },
      { en: "made", pron: "메이드", ko: "만들어진 (make의 과거분사)", zh: "做的，制作的" },
      { en: "palace", pron: "팰리스", ko: "궁, 궁궐", zh: "宫殿" },
      { en: "rice", pron: "라이스", ko: "쌀, 밥", zh: "米，米饭" },
      { en: "ago", pron: "어고", ko: "~ 전에", zh: "…以前" }
    ],
    sentences: [
      { en: "This palace was built in 1395.", pron: "디스 팰리스 워즈 빌트 인 써틴 나인티파이브.", ko: "이 궁은 1395년에 지어졌어요.", kind: "상태 (~되다)", parts: "S:This palace|V:was built|M:in 1395" },
      { en: "Rice cake is made from rice.", pron: "라이스 케이크 이즈 메이드 프롬 라이스.", ko: "떡은 쌀로 만들어요.", kind: "상태 (~되다)", parts: "S:Rice cake|V:is made|M:from rice" },
      { en: "It was built about 600 years ago.", pron: "잇 워즈 빌트 어바웃 식스 헌드레드 이어즈 어고.", ko: "약 600년 전에 지어졌어요.", kind: "상태 (~되다)", parts: "S:It|V:was built|M:about 600 years ago" }
    ],
    challenge: { en: "Hangul was made by King Sejong.", pron: "한글 워즈 메이드 바이 킹 세종.", ko: "한글은 세종대왕이 만들었어요.", kind: "상태 (~되다)", parts: "S:Hangul|V:was made|M:by King Sejong" },
    grammar: "'누가 했는지'보다 <b>'무엇이 어떻게 되었는지'</b>가 중요할 때는 <b>be + 과거분사</b>. <b>상태</b> 틀이라서 지금 일은 <b>is</b> made, 지난 일은 <b>was</b> built. 누가 했는지 붙이려면 <b>by</b>. 두 문장을 비교해 보세요 → King Sejong <b>made</b> Hangul. (행동) / Hangul <b>was made by</b> King Sejong. (한글이 주인공) 중국어 '这座宫殿<b>是</b>1395年建<b>的</b>'의 '是…的'와 같은 느낌이에요. 연도는 둘씩 끊어 읽어요 → 1395 = thirteen / ninety-five. (1395년은 경복궁이 지어진 해예요.)",
    dialogue: [
      { who: "A", en: "Wow. When was this palace ___?", answer: "built" },
      { who: "B", en: "It ___ built in 1395.", answer: "was" },
      { who: "A", en: "So it was built about 600 years ___.", answer: "ago" },
      { who: "B", en: "Yes. Do you want to try some rice cake?", answer: "" },
      { who: "A", en: "Sure. What is it ___ from?", answer: "made" },
      { who: "B", en: "It's made from ___.", answer: "rice" }
    ],
    quizLabel: "Day 46 복습 퀴즈",
    quiz: [
      { q: "'이미 점심 먹었어요'를 영어로?", a: "I have already eaten lunch." },
      { q: "'다 끝났어요?'를 영어로?", a: "Have you finished yet?" },
      { q: "yet은 문장의 어디에 놓을까요?", a: "맨 끝 (She hasn't done it yet.)" }
    ]
  },
  {
    day: 48,
    title: "~해 보여요, ~인 것 같아요 (look / sound / I think)",
    situation: "음식 사진을 보거나 계획을 듣고 내 느낌과 생각을 말해요.",
    words: [
      { en: "think", pron: "띵크", ko: "생각하다", zh: "觉得，想" },
      { en: "look", pron: "룩", ko: "~해 보이다", zh: "看起来" },
      { en: "sound", pron: "사운드", ko: "~하게 들리다", zh: "听起来" },
      { en: "delicious", pron: "딜리셔스", ko: "맛있는", zh: "好吃" },
      { en: "fun", pron: "펀", ko: "재미있는", zh: "有意思" }
    ],
    sentences: [
      { en: "This soup looks really delicious.", pron: "디스 수프 룩스 리얼리 딜리셔스.", ko: "이 국 정말 맛있어 보여요.", kind: "행동", parts: "S:This soup|V:looks|C:really delicious" },
      { en: "That sounds really fun.", pron: "댓 사운즈 리얼리 펀.", ko: "그거 정말 재미있겠네요.", kind: "행동", parts: "S:That|V:sounds|C:really fun" },
      { en: "I think it's too spicy.", pron: "아이 띵크 잇츠 투 스파이시.", ko: "너무 매운 것 같아요.", kind: "행동 + 상태", parts: "S:I|V:think|S:it|L:'s|C:too spicy" }
    ],
    challenge: { en: "I don't think it's far from here.", pron: "아이 돈트 띵크 잇츠 파 프롬 히어.", ko: "여기서 멀지 않은 것 같아요.", kind: "행동 + 상태", parts: "S:I|A:don't|V:think|S:it|L:'s|C:far|M:from here" },
    grammar: "눈으로 본 느낌은 <b>look</b> + 상태 말 (看起来), 귀로 들은 느낌은 <b>sound</b> + 상태 말 (听起来). look과 sound는 <b>행동</b> 동사처럼 움직여요 (It look<b>s</b> / <b>Does</b> it look ~?). 그런데 뒤에는 delicious, fun 같은 <b>상태 말</b>이 바로 와요. 내 생각은 <b>I think</b> + 문장 (我觉得). 아니라고 할 때는 앞쪽을 부정해요 → I <b>don't think</b> it's far. (중국어 '我觉得不远'과 not의 자리가 달라요.)",
    dialogue: [
      { who: "A", en: "Let's go hiking this weekend.", answer: "" },
      { who: "B", en: "That ___ fun!", answer: "sounds" },
      { who: "A", en: "Let's eat here after hiking. This soup looks ___.", answer: "delicious" },
      { who: "B", en: "It ___ very spicy, too.", answer: "looks" },
      { who: "A", en: "Is it far from the station?", answer: "" },
      { who: "B", en: "I don't ___ it's far.", answer: "think" }
    ],
    quizLabel: "Day 47 복습 퀴즈",
    quiz: [
      { q: "'이 궁은 1395년에 지어졌어요'를 영어로?", a: "This palace was built in 1395." },
      { q: "'떡은 쌀로 만들어요'를 영어로?", a: "Rice cake is made from rice." },
      { q: "'600년 전에'를 영어로?", a: "600 years ago (ago는 뒤에 붙여요)" }
    ]
  },
  {
    day: 49,
    title: "유명한 곳 소개하기 (famous for / one of the most)",
    situation: "외국인 손님에게 도시와 시장, 마을을 소개해요. (관광 안내)",
    words: [
      { en: "famous", pron: "페이머스", ko: "유명한", zh: "有名" },
      { en: "traditional", pron: "트러디셔널", ko: "전통적인", zh: "传统的" },
      { en: "village", pron: "빌리지", ko: "마을", zh: "村子" },
      { en: "market", pron: "마킷", ko: "시장", zh: "市场" },
      { en: "popular", pron: "파퓰러", ko: "인기 있는", zh: "受欢迎" }
    ],
    sentences: [
      { en: "Jeonju is famous for bibimbap.", pron: "전주 이즈 페이머스 포 비빔밥.", ko: "전주는 비빔밥으로 유명해요.", kind: "상태", parts: "S:Jeonju|L:is|C:famous|M:for bibimbap" },
      { en: "This is a traditional Korean village.", pron: "디스 이즈 어 트러디셔널 코리언 빌리지.", ko: "여기는 한국 전통 마을이에요.", kind: "상태", parts: "S:This|L:is|C:a traditional Korean village" },
      { en: "This market is very popular.", pron: "디스 마킷 이즈 베리 파퓰러.", ko: "이 시장은 아주 인기가 많아요.", kind: "상태", parts: "S:This market|L:is|C:very popular" }
    ],
    challenge: { en: "It's one of the most famous markets in Seoul.", pron: "잇츠 원 오브 더 모스트 페이머스 마킷츠 인 서울.", ko: "서울에서 가장 유명한 시장 중 하나예요.", kind: "상태", parts: "S:It|L:'s|C:one of the most famous markets|M:in Seoul" },
    grammar: "소개할 때 쓰는 세 가지 틀이에요. ① <b>be famous for</b> + 유명한 것 (以…闻名) → Jeonju is famous <b>for</b> bibimbap. ② <b>be popular with</b> + 사람 → It's popular <b>with</b> young people. ③ <b>one of the</b> + 가장 + <b>여럿 모양(s)</b> (最…之一) → one of the most famous market<b>s</b> ⭕ / market ❌. '여럿 중의 하나'라서 뒤에 꼭 s가 붙어요. 모두 <b>상태</b> 틀(is / are)이라서 Day 35의 '가장'과 이어서 쓰면 돼요.",
    dialogue: [
      { who: "A", en: "What is this city famous ___?", answer: "for" },
      { who: "B", en: "It's famous for its ___ food.", answer: "traditional" },
      { who: "A", en: "Where should I go first?", answer: "" },
      { who: "B", en: "Go to the ___. It's very popular.", answer: "market" },
      { who: "A", en: "Is there a traditional ___, too?", answer: "village" },
      { who: "B", en: "Yes. It's one of the most ___ places here.", answer: "famous" }
    ],
    quizLabel: "Day 48 복습 퀴즈",
    quiz: [
      { q: "'그거 정말 재미있겠네요'를 영어로?", a: "That sounds really fun." },
      { q: "'너무 매운 것 같아요'를 영어로?", a: "I think it's too spicy." },
      { q: "중국어 '看起来'는 look일까요, sound일까요?", a: "look (听起来가 sound)" }
    ]
  },
  {
    day: 50,
    title: "좋아하는 장소 소개하기 (말하기 시험 맛보기) + Day 41~49 총정리",
    situation: "\"서울에서 가장 좋아하는 곳을 소개해 주세요\"에 다섯 문장으로 대답해요.",
    words: [
      { en: "place", pron: "플레이스", ko: "장소, 곳", zh: "地方" },
      { en: "recommend", pron: "레커멘드", ko: "추천하다", zh: "推荐" },
      { en: "especially", pron: "이스페셜리", ko: "특히", zh: "特别，尤其" },
      { en: "view", pron: "뷰", ko: "경치, 전망", zh: "风景，景色" },
      { en: "night", pron: "나잇", ko: "밤", zh: "夜晚" }
    ],
    sentences: [
      { en: "It's my favorite place in Seoul.", pron: "잇츠 마이 페이버릿 플레이스 인 서울.", ko: "서울에서 제가 가장 좋아하는 곳이에요.", kind: "상태", parts: "S:It|L:'s|C:my favorite place|M:in Seoul" },
      { en: "The view is especially beautiful.", pron: "더 뷰 이즈 이스페셜리 뷰티풀.", ko: "경치가 특히 아름다워요.", kind: "상태", parts: "S:The view|L:is|C:especially beautiful" },
      { en: "I recommend visiting at night.", pron: "아이 레커멘드 비지팅 앳 나잇.", ko: "밤에 가 보시는 걸 추천해요.", kind: "행동", parts: "S:I|V:recommend|O:visiting|M:at night" }
    ],
    challenge: { en: "I have been there many times with my family.", pron: "아이 해브 빈 데어 메니 타임즈 위드 마이 패밀리.", ko: "가족과 여러 번 가 봤어요.", kind: "have + 과거분사", parts: "S:I|V:have been|M:there|M:many times|M:with my family" },
    grammar: "장소 소개는 <b>다섯 문장 틀</b>에 넣으면 길게 말할 수 있어요 → ① 어디인지 (It's my favorite place <b>in</b> Seoul.) ② 위치 (It's <b>next to</b> ~ / <b>near</b> ~) ③ 유명한 점 (It's <b>famous for</b> ~ / It <b>was built</b> in ~) ④ 내 경험 (I <b>have been</b> there ~) ⑤ 추천 (I <b>recommend</b> ~ing / You <b>should</b> ~). recommend 뒤의 동사는 enjoy처럼 <b>ing</b> 모양이에요.<br><b>한눈에 정리 (Day 41~49)</b> — 시간: at 시각 / on 요일 / in 달 · 장소: at 점 / on 면·층 / in 안, next to / behind / between · 목적: to + 동사 · 좋아하는 일: like / enjoy + ing · 계속: have lived for / since · 벌써·아직: already / yet · 되었어요: was built / is made · 느낌·생각: look / sound / I think · 소개: famous for / one of the most ~s",
    dialogue: [
      { who: "A", en: "What is your favorite ___ in Seoul?", answer: "place" },
      { who: "B", en: "Namsan. It's ___ for its night view.", answer: "famous" },
      { who: "A", en: "Have you been there?", answer: "" },
      { who: "B", en: "Yes, many times. The view is ___ beautiful at night.", answer: "especially" },
      { who: "A", en: "When should I go?", answer: "" },
      { who: "B", en: "I ___ visiting in the fall.", answer: "recommend" }
    ],
    quizLabel: "Day 41~49 총복습 퀴즈",
    quiz: [
      { q: "(Day 41 · 시간) '수업은 9시에 시작해요'를 영어로?", a: "The class starts at nine o'clock." },
      { q: "(Day 42 · 장소) '화장실은 2층에 있어요'를 영어로?", a: "The restroom is on the second floor." },
      { q: "(Day 43 · 목적) '공부하러 한국에 왔어요'를 영어로?", a: "I came to Korea to study." },
      { q: "(Day 45 · 계속) '여기 얼마나 사셨어요?'를 영어로?", a: "How long have you lived here?" },
      { q: "(Day 47 · 되었어요) '이 궁은 1395년에 지어졌어요'를 영어로?", a: "This palace was built in 1395." },
      { q: "(Day 49 · 소개) '전주는 비빔밥으로 유명해요'를 영어로?", a: "Jeonju is famous for bibimbap." }
    ]
  },
  {
    day: 51,
    title: "조금 있어요 / 하나도 없어요 (some / any)",
    situation: "냉장고에 뭐가 있는지 보고, 장 볼 것을 말해요.",
    words: [
      { en: "some", pron: "썸", ko: "약간의, 몇몇", zh: "一些" },
      { en: "any", pron: "애니", ko: "(부정·질문에서) 조금도, 어떤", zh: "任何，一点儿（也）" },
      { en: "fruit", pron: "프루트", ko: "과일", zh: "水果" },
      { en: "egg", pron: "에그", ko: "달걀", zh: "鸡蛋" },
      { en: "fridge", pron: "프리지", ko: "냉장고", zh: "冰箱" }
    ],
    sentences: [
      { en: "I need some eggs and milk.", pron: "아이 니드 썸 에그즈 앤 밀크.", ko: "달걀이랑 우유가 좀 필요해요.", kind: "행동", parts: "S:I|V:need|O:some eggs and milk" },
      { en: "We don't have any fruit.", pron: "위 돈트 해브 애니 프루트.", ko: "과일이 하나도 없어요.", kind: "행동", parts: "S:We|A:don't|V:have|O:any fruit" },
      { en: "Do you have any questions?", pron: "두 유 해브 애니 퀘스천즈?", ko: "질문 있으세요?", kind: "행동", parts: "A:Do|S:you|V:have|O:any questions" }
    ],
    challenge: { en: "There is some water in the fridge.", pron: "데어 리즈 썸 워터 인 더 프리지.", ko: "냉장고에 물이 좀 있어요.", kind: "상태", parts: "X:There|L:is|S:some water|M:in the fridge" },
    grammar: "정확한 수를 말하지 않고 '좀' 있다고 할 때는 <b>some</b>. 그런데 <b>아니에요</b>와 <b>질문</b>에서는 <b>any</b>로 바뀌어요 → I have <b>some</b> eggs. / I don't have <b>any</b> eggs. / Do you have <b>any</b> eggs? 중국어 '一些'는 문장 종류와 상관없이 쓰지만, 영어는 문장 종류를 보고 골라요. 단, 권하거나 부탁할 때는 질문이어도 some을 써요 → Can you buy <b>some</b> milk?",
    dialogue: [
      { who: "A", en: "Do we have ___ eggs?", answer: "any" },
      { who: "B", en: "No, we don't have any. But we have ___ milk.", answer: "some" },
      { who: "A", en: "Is there any ___?", answer: "fruit" },
      { who: "B", en: "Yes, there is some in the ___.", answer: "fridge" },
      { who: "A", en: "Good. I will buy some eggs later.", answer: "" },
      { who: "B", en: "Thanks. Can you buy some ___, too?", answer: "rice" }
    ],
    quizLabel: "Day 50 복습 퀴즈",
    quiz: [
      { q: "'서울에서 제가 가장 좋아하는 곳이에요'를 영어로?", a: "It's my favorite place in Seoul." },
      { q: "'밤에 가 보시는 걸 추천해요'를 영어로?", a: "I recommend visiting at night." },
      { q: "recommend 뒤의 동사는 어떤 모양일까요?", a: "ing 모양 (recommend visiting)" }
    ]
  },
  {
    day: 52,
    title: "많아요 / 조금 있어요 (a lot of / a few / a little)",
    situation: "시간이 얼마나 있는지, 숙제가 얼마나 많은지 말해요.",
    words: [
      { en: "a lot of", pron: "얼랏 오브", ko: "많은", zh: "很多" },
      { en: "a few", pron: "어 퓨", ko: "몇 개의 (셀 수 있는 것)", zh: "几个" },
      { en: "time", pron: "타임", ko: "시간", zh: "时间" },
      { en: "homework", pron: "홈워크", ko: "숙제", zh: "作业" },
      { en: "snack", pron: "스낵", ko: "간식", zh: "零食" }
    ],
    sentences: [
      { en: "She has a lot of homework.", pron: "쉬 해즈 얼랏 오브 홈워크.", ko: "아이는 숙제가 많아요.", kind: "행동", parts: "S:She|V:has|O:a lot of homework" },
      { en: "I have a few questions.", pron: "아이 해브 어 퓨 퀘스천즈.", ko: "질문이 몇 개 있어요.", kind: "행동", parts: "S:I|V:have|O:a few questions" },
      { en: "We have a little time.", pron: "위 해브 어 리틀 타임.", ko: "시간이 조금 있어요.", kind: "행동", parts: "S:We|V:have|O:a little time" }
    ],
    challenge: { en: "I don't have much time today.", pron: "아이 돈트 해브 머치 타임 투데이.", ko: "오늘은 시간이 별로 없어요.", kind: "행동", parts: "S:I|A:don't|V:have|O:much time|M:today" },
    grammar: "'많은'은 <b>a lot of</b> 하나면 돼요. 셀 수 있든 없든 다 써요 → a lot of friends / a lot of homework. '조금'은 나눠요 → 셀 수 있는 것은 <b>a few</b> + s (a few question<b>s</b>), 셀 수 없는 것은 <b>a little</b> (a little time). Day 32의 How many / How much와 같은 기준이에요. 아니에요·질문에서는 <b>many / much</b>를 많이 써요 → I don't have <b>much</b> time. homework는 셀 수 없어서 s를 안 붙여요 (homeworks ❌).",
    dialogue: [
      { who: "A", en: "Do you have ___ today?", answer: "time" },
      { who: "B", en: "Sorry, I only have a ___ time.", answer: "little" },
      { who: "A", en: "Is your daughter busy, too?", answer: "" },
      { who: "B", en: "Yes. She has a ___ of homework.", answer: "lot" },
      { who: "A", en: "Oh. I have a ___ questions about the class.", answer: "few" },
      { who: "B", en: "Okay. Let's talk and have a ___.", answer: "snack" }
    ],
    quizLabel: "Day 51 복습 퀴즈",
    quiz: [
      { q: "'과일이 하나도 없어요'를 영어로?", a: "We don't have any fruit." },
      { q: "'질문 있으세요?'를 영어로?", a: "Do you have any questions?" },
      { q: "아니에요·질문 문장에서는 some일까요, any일까요?", a: "any" }
    ]
  },
  {
    day: 53,
    title: "예전에는 ~했어요 (used to)",
    situation: "예전의 나와 지금의 나를 비교해서 말해요.",
    words: [
      { en: "used to", pron: "유스 투", ko: "예전에 ~했었다 (지금은 아님)", zh: "以前（常常）" },
      { en: "young", pron: "영", ko: "어린, 젊은", zh: "年轻" },
      { en: "short", pron: "쇼트", ko: "짧은", zh: "短" },
      { en: "hair", pron: "헤어", ko: "머리카락", zh: "头发" },
      { en: "company", pron: "컴퍼니", ko: "회사", zh: "公司" }
    ],
    sentences: [
      { en: "I used to live in China.", pron: "아이 유스 투 리브 인 차이나.", ko: "예전에는 중국에 살았어요.", kind: "행동", parts: "S:I|A:used to|V:live|M:in China" },
      { en: "I used to work for a company.", pron: "아이 유스 투 워크 포 어 컴퍼니.", ko: "예전에는 회사에 다녔어요.", kind: "행동", parts: "S:I|A:used to|V:work|M:for a company" },
      { en: "She used to have short hair.", pron: "쉬 유스 투 해브 쇼트 헤어.", ko: "아이는 예전에 머리가 짧았어요.", kind: "행동", parts: "S:She|A:used to|V:have|O:short hair" }
    ],
    challenge: { en: "I didn't use to like spicy food.", pron: "아이 디든트 유스 투 라이크 스파이시 푸드.", ko: "예전에는 매운 음식을 안 좋아했어요.", kind: "행동", parts: "S:I|A:didn't use to|V:like|O:spicy food" },
    grammar: "<b>used to + 원래 모양</b> = 예전에는 그랬는데 <b>지금은 아니에요</b>. 중국어 '<b>以前</b>…'과 같아요. 그냥 과거(I lived in China)는 지금도 그런지 알 수 없지만, used to에는 '지금은 달라요'가 들어 있어요. 발음은 '유즈드 투'가 아니라 <b>유스 투</b>. 아니에요는 <b>didn't use to</b> (did가 과거 표시를 가져가서 d가 빠져요). She여도 모양이 안 바뀌어서 편해요.",
    dialogue: [
      { who: "A", en: "Did you always live in Korea?", answer: "" },
      { who: "B", en: "No. I ___ to live in China.", answer: "used" },
      { who: "A", en: "Did you work there?", answer: "" },
      { who: "B", en: "Yes. I used to work for a ___.", answer: "company" },
      { who: "A", en: "Is this you in the photo? You look so ___!", answer: "young" },
      { who: "B", en: "Yes! I used to ___ short hair.", answer: "have" }
    ],
    quizLabel: "Day 52 복습 퀴즈",
    quiz: [
      { q: "'아이는 숙제가 많아요'를 영어로?", a: "She has a lot of homework." },
      { q: "'질문이 몇 개 있어요'를 영어로?", a: "I have a few questions." },
      { q: "time(시간) 앞에는 a few일까요, a little일까요?", a: "a little (셀 수 없어서)" }
    ]
  },
  {
    day: 54,
    title: "공손하게 묻기 (Do you know where ~?)",
    situation: "길에서 약국이 어디 있는지, 언제 닫는지 공손하게 물어요.",
    words: [
      { en: "tell", pron: "텔", ko: "말해 주다, 알려 주다", zh: "告诉" },
      { en: "close", pron: "클로즈", ko: "(문을) 닫다", zh: "关门" },
      { en: "bank", pron: "뱅크", ko: "은행", zh: "银行" },
      { en: "pharmacy", pron: "파머시", ko: "약국", zh: "药店" },
      { en: "excuse me", pron: "익스큐즈 미", ko: "실례합니다", zh: "不好意思，请问" }
    ],
    sentences: [
      { en: "Do you know where the pharmacy is?", pron: "두 유 노 웨어 더 파머시 이즈?", ko: "약국이 어디 있는지 아세요?", kind: "행동", parts: "A:Do|S:you|V:know|O:where the pharmacy is" },
      { en: "Can you tell me where it is?", pron: "캔 유 텔 미 웨어 잇 이즈?", ko: "어디 있는지 알려 주실 수 있나요?", kind: "행동", parts: "A:Can|S:you|V:tell|O:me|O:where it is" },
      { en: "I don't know when it closes.", pron: "아이 돈트 노 웬 잇 클로지즈.", ko: "언제 닫는지 모르겠어요.", kind: "행동", parts: "S:I|A:don't|V:know|O:when it closes" }
    ],
    challenge: { en: "Do you know what time the bank closes?", pron: "두 유 노 왓 타임 더 뱅크 클로지즈?", ko: "은행이 몇 시에 닫는지 아세요?", kind: "행동", parts: "A:Do|S:you|V:know|O:what time the bank closes" },
    grammar: "질문을 다른 문장 <b>안에 넣으면</b> 순서가 보통 문장으로 돌아가요. Where <b>is</b> the pharmacy? → Do you know where the pharmacy <b>is</b>? (is가 뒤로) / When <b>does</b> it close? → I don't know when it close<b>s</b>. (does가 사라지고 s가 돌아와요) 질문 표시는 앞의 Do you know가 이미 했기 때문이에요. 중국어 '你知道药店在哪儿吗?'는 순서가 안 바뀌어서 중국어 순서대로 말하면 맞아요. 바로 묻는 것보다 훨씬 공손하게 들려요.",
    dialogue: [
      { who: "A", en: "___ me. Do you know where the pharmacy is?", answer: "Excuse" },
      { who: "B", en: "Yes. It's next to the ___.", answer: "bank" },
      { who: "A", en: "Thank you. Do you know when it ___?", answer: "closes" },
      { who: "B", en: "Sorry, I don't know.", answer: "" },
      { who: "A", en: "That's okay. Can you ___ me where the bank is?", answer: "tell" },
      { who: "B", en: "Sure. It's near exit two.", answer: "" }
    ],
    quizLabel: "Day 53 복습 퀴즈",
    quiz: [
      { q: "'예전에는 중국에 살았어요'를 영어로?", a: "I used to live in China." },
      { q: "'아이는 예전에 머리가 짧았어요'를 영어로?", a: "She used to have short hair." },
      { q: "used to에는 어떤 뜻이 숨어 있을까요?", a: "지금은 아니에요" }
    ]
  },
  {
    day: 55,
    title: "~하는 사람, ~한 물건 (who / that)",
    situation: "\"저 사람 누구예요?\"에 '어제 전화한 사람'처럼 설명을 붙여 대답해요.",
    words: [
      { en: "who", pron: "후", ko: "누구, ~하는 (사람)", zh: "谁，…的（人）" },
      { en: "person", pron: "퍼슨", ko: "사람", zh: "人" },
      { en: "woman", pron: "우먼", ko: "여자", zh: "女人" },
      { en: "glasses", pron: "글래시즈", ko: "안경", zh: "眼镜" },
      { en: "bag", pron: "백", ko: "가방", zh: "包" }
    ],
    sentences: [
      { en: "He is the person who called me.", pron: "히 이즈 더 퍼슨 후 콜드 미.", ko: "그분이 저한테 전화한 사람이에요.", kind: "상태", parts: "S:He|L:is|C:the person who called me" },
      { en: "This is the bag that I bought.", pron: "디스 이즈 더 백 댓 아이 보트.", ko: "이게 제가 산 가방이에요.", kind: "상태", parts: "S:This|L:is|C:the bag that I bought" },
      { en: "I know a woman who speaks English.", pron: "아이 노 어 우먼 후 스픽스 잉글리시.", ko: "영어 하는 여자분을 알아요.", kind: "행동", parts: "S:I|V:know|O:a woman who speaks English" }
    ],
    challenge: { en: "The woman who wears glasses is my neighbor.", pron: "더 우먼 후 웨어즈 글래시즈 이즈 마이 네이버.", ko: "안경 쓴 여자분이 제 이웃이에요.", kind: "상태", parts: "S:The woman who wears glasses|L:is|C:my neighbor" },
    grammar: "중국어와 한국어는 꾸미는 말이 <b>앞</b>에 와요 → '给我打电话<b>的</b>人'. 영어는 반대로 <b>뒤</b>에 붙여요 → the person <b>who</b> called me. 사람 뒤에는 <b>who</b>, 물건 뒤에는 <b>that</b>을 놓고 설명을 이어요. who와 that이 중국어 '的' 역할을 한다고 생각하면 쉬워요. 순서: 먼저 '사람 / 물건'을 말하고 → who / that → 설명. buy(사다)의 과거는 <b>bought</b>(보트)예요.",
    dialogue: [
      { who: "A", en: "Who is that ___?", answer: "woman" },
      { who: "B", en: "She is the person ___ called me yesterday.", answer: "who" },
      { who: "A", en: "The woman who wears ___?", answer: "glasses" },
      { who: "B", en: "Yes. She is a teacher who ___ my daughter.", answer: "helps" },
      { who: "A", en: "I see. Is this her bag?", answer: "" },
      { who: "B", en: "No. This is the bag ___ I bought.", answer: "that" }
    ],
    quizLabel: "Day 54 복습 퀴즈",
    quiz: [
      { q: "'약국이 어디 있는지 아세요?'를 영어로?", a: "Do you know where the pharmacy is?" },
      { q: "'언제 닫는지 모르겠어요'를 영어로?", a: "I don't know when it closes." },
      { q: "Do you know where the bank ( )? 빈칸에 들어갈 말은?", a: "is (is가 맨 뒤로 가요)" }
    ]
  },
  {
    day: 56,
    title: "~한 곳, ~한 날 (where / when)",
    situation: "고향과 추억의 장소를 설명해요.",
    words: [
      { en: "restaurant", pron: "레스토랑", ko: "식당", zh: "餐厅" },
      { en: "hometown", pron: "홈타운", ko: "고향", zh: "家乡" },
      { en: "born", pron: "본", ko: "태어난", zh: "出生" },
      { en: "city", pron: "시티", ko: "도시", zh: "城市" },
      { en: "remember", pron: "리멤버", ko: "기억하다", zh: "记得" }
    ],
    sentences: [
      { en: "This is the restaurant where we met.", pron: "디스 이즈 더 레스토랑 웨어 위 멧.", ko: "여기가 우리가 만난 식당이에요.", kind: "상태", parts: "S:This|L:is|C:the restaurant where we met" },
      { en: "My hometown is a small city.", pron: "마이 홈타운 이즈 어 스몰 시티.", ko: "제 고향은 작은 도시예요.", kind: "상태", parts: "S:My hometown|L:is|C:a small city" },
      { en: "I was born in a small city.", pron: "아이 워즈 본 인 어 스몰 시티.", ko: "저는 작은 도시에서 태어났어요.", kind: "상태 (~되다)", parts: "S:I|V:was born|M:in a small city" }
    ],
    challenge: { en: "I remember the day when we first met.", pron: "아이 리멤버 더 데이 웬 위 퍼스트 멧.", ko: "우리가 처음 만난 날을 기억해요.", kind: "행동", parts: "S:I|V:remember|O:the day when we first met" },
    grammar: "어제와 같은 방법이에요. 장소 뒤에는 <b>where</b> + 문장, 때 뒤에는 <b>when</b> + 문장 → the restaurant <b>where</b> we met (우리가 만난 식당) / the day <b>when</b> we met (우리가 만난 날). 중국어 '我们见面<b>的</b>餐厅'과 순서가 반대예요. '태어났다'는 <b>was born</b> (Day 47의 '~되었어요' 틀)이라서 I born ❌ / I <b>was</b> born ⭕. meet(만나다)의 과거는 <b>met</b>이에요.",
    dialogue: [
      { who: "A", en: "Where is your ___?", answer: "hometown" },
      { who: "B", en: "It's a small ___ in China.", answer: "city" },
      { who: "A", en: "Were you ___ there?", answer: "born" },
      { who: "B", en: "Yes. And this is the restaurant ___ I met my husband.", answer: "where" },
      { who: "A", en: "Wow. Do you ___ that day?", answer: "remember" },
      { who: "B", en: "Of course!", answer: "" }
    ],
    quizLabel: "Day 55 복습 퀴즈",
    quiz: [
      { q: "'그분이 저한테 전화한 사람이에요'를 영어로?", a: "He is the person who called me." },
      { q: "'이게 제가 산 가방이에요'를 영어로?", a: "This is the bag that I bought." },
      { q: "사람을 꾸밀 때는 who일까요, that일까요?", a: "who (물건은 that)" }
    ]
  },
  {
    day: 57,
    title: "너무 ~해요 / 충분해요 (too / enough)",
    situation: "음식이 너무 짜다, 가방이 너무 무겁다고 말해요.",
    words: [
      { en: "enough", pron: "이너프", ko: "충분한, 충분히", zh: "够" },
      { en: "heavy", pron: "헤비", ko: "무거운", zh: "重" },
      { en: "sweet", pron: "스윗", ko: "단", zh: "甜" },
      { en: "salty", pron: "솔티", ko: "짠", zh: "咸" },
      { en: "carry", pron: "캐리", ko: "들다, 나르다", zh: "拿，搬" }
    ],
    sentences: [
      { en: "This soup is too salty.", pron: "디스 수프 이즈 투 솔티.", ko: "이 국은 너무 짜요.", kind: "상태", parts: "S:This soup|L:is|C:too salty" },
      { en: "This bag is too heavy to carry.", pron: "디스 백 이즈 투 헤비 투 캐리.", ko: "이 가방은 너무 무거워서 못 들어요.", kind: "상태", parts: "S:This bag|L:is|C:too heavy|M:to carry" },
      { en: "We have enough time.", pron: "위 해브 이너프 타임.", ko: "시간은 충분해요.", kind: "행동", parts: "S:We|V:have|O:enough time" }
    ],
    challenge: { en: "It's not sweet enough for the kids.", pron: "잇츠 낫 스윗 이너프 포 더 키즈.", ko: "아이들한테는 덜 달아요.", kind: "상태", parts: "S:It|L:'s not|C:sweet enough|M:for the kids" },
    grammar: "<b>too</b> + 상태 말 = '너무' (지나쳐서 <b>안 좋다</b>는 뜻). very(아주)와 달라요 → It's very sweet. (아주 달아요 — 좋을 수도 있음) / It's <b>too</b> sweet. (너무 달아서 싫어요) 중국어 '<b>太</b>咸了'와 같아요. <b>too ~ to</b> + 동사 = 너무 ~해서 못 해요. <b>enough</b>는 자리를 조심해요 → 물건 <b>앞</b>: enough time / 상태 말 <b>뒤</b>: sweet enough ⭕ / enough sweet ❌",
    dialogue: [
      { who: "A", en: "How is the soup?", answer: "" },
      { who: "B", en: "It's ___ salty for me.", answer: "too" },
      { who: "A", en: "Sorry. Is the cake ___ enough?", answer: "sweet" },
      { who: "B", en: "It's good. But it's not sweet ___ for the kids.", answer: "enough" },
      { who: "A", en: "Okay. Can you ___ this bag?", answer: "carry" },
      { who: "B", en: "No, it's too ___ to carry.", answer: "heavy" }
    ],
    quizLabel: "Day 56 복습 퀴즈",
    quiz: [
      { q: "'여기가 우리가 만난 식당이에요'를 영어로?", a: "This is the restaurant where we met." },
      { q: "'저는 작은 도시에서 태어났어요'를 영어로?", a: "I was born in a small city." },
      { q: "'태어났다'는 I born일까요, I was born일까요?", a: "I was born" }
    ]
  },
  {
    day: 58,
    title: "해라 / 하지 마 (Do ~ / Don't ~ / Be ~)",
    situation: "집에서 아이에게 손 씻기, 조심하기를 말해요.",
    words: [
      { en: "forget", pron: "포겟", ko: "잊다", zh: "忘记" },
      { en: "careful", pron: "케어풀", ko: "조심하는", zh: "小心" },
      { en: "touch", pron: "터치", ko: "만지다", zh: "碰，摸" },
      { en: "turn off", pron: "턴 오프", ko: "끄다", zh: "关掉" },
      { en: "wash", pron: "워시", ko: "씻다", zh: "洗" }
    ],
    sentences: [
      { en: "Don't forget to wash your hands.", pron: "돈트 포겟 투 워시 유어 핸즈.", ko: "손 씻는 거 잊지 마.", kind: "행동 (시키기)", parts: "A:Don't|V:forget|O:to wash your hands" },
      { en: "Be careful, it's hot.", pron: "비 케어풀, 잇츠 핫.", ko: "조심해, 뜨거워.", kind: "상태 (시키기) + 상태", parts: "L:Be|C:careful|S:it|L:'s|C:hot" },
      { en: "Please turn off the TV.", pron: "플리즈 턴 오프 더 티비.", ko: "TV 좀 꺼 줘.", kind: "행동 (시키기)", parts: "X:Please|V:turn off|O:the TV" }
    ],
    challenge: { en: "Don't touch it, and be careful.", pron: "돈트 터치 잇, 앤 비 케어풀.", ko: "만지지 말고 조심해.", kind: "행동 (시키기) + 상태 (시키기)", parts: "A:Don't|V:touch|O:it|J:and|L:be|C:careful" },
    grammar: "시킬 때는 '누가'를 빼고 <b>동사 원래 모양</b>으로 바로 시작해요 → <b>Wash</b> your hands. 하지 말라고 할 때는 앞에 <b>Don't</b> → <b>Don't</b> touch it. 여기서도 상태 / 행동 틀이 그대로예요. 행동을 시키면 동사로(Wash ~), <b>상태</b>를 시키면 <b>Be</b> + 상태 말로 → <b>Be</b> careful. / <b>Be</b> quiet. (Careful! 만 말해도 통해요.) <b>Don't forget to</b> + 동사 = ~하는 거 잊지 마. please를 붙이면 부드러워져요.",
    dialogue: [
      { who: "A", en: "Mom, I'm hungry.", answer: "" },
      { who: "B", en: "Okay. ___ your hands first.", answer: "Wash" },
      { who: "A", en: "Can I help you cook?", answer: "" },
      { who: "B", en: "Sure. But be ___. It's hot.", answer: "careful" },
      { who: "A", en: "Okay. I won't ___ it.", answer: "touch" },
      { who: "B", en: "Good. And don't ___ to turn off the TV.", answer: "forget" }
    ],
    quizLabel: "Day 57 복습 퀴즈",
    quiz: [
      { q: "'이 국은 너무 짜요'를 영어로?", a: "This soup is too salty." },
      { q: "'시간은 충분해요'를 영어로?", a: "We have enough time." },
      { q: "'충분히 달다'는 enough sweet일까요, sweet enough일까요?", a: "sweet enough" }
    ]
  },
  {
    day: 59,
    title: "~하게 해 주다 (let / make / help)",
    situation: "\"내가 도와줄게\" \"찾는 것 좀 도와줘\"를 말해요.",
    words: [
      { en: "let", pron: "렛", ko: "~하게 해 주다", zh: "让" },
      { en: "show", pron: "쇼", ko: "보여 주다", zh: "给…看" },
      { en: "laugh", pron: "래프", ko: "웃다", zh: "笑" },
      { en: "find", pron: "파인드", ko: "찾다", zh: "找到" },
      { en: "funny", pron: "퍼니", ko: "웃긴", zh: "好笑" }
    ],
    sentences: [
      { en: "Let me help you.", pron: "렛 미 헬프 유.", ko: "제가 도와줄게요.", kind: "행동 (시키기)", parts: "V:Let|O:me|V:help|O:you" },
      { en: "She makes me laugh every day.", pron: "쉬 메익스 미 래프 에브리 데이.", ko: "아이가 매일 저를 웃게 해요.", kind: "행동", parts: "S:She|V:makes|O:me|V:laugh|M:every day" },
      { en: "Can you help me find it?", pron: "캔 유 헬프 미 파인드 잇?", ko: "그거 찾는 것 좀 도와줄래요?", kind: "행동", parts: "A:Can|S:you|V:help|O:me|V:find|O:it" }
    ],
    challenge: { en: "Let me show you how to do it.", pron: "렛 미 쇼 유 하우 투 두 잇.", ko: "어떻게 하는지 보여 줄게요.", kind: "행동 (시키기)", parts: "V:Let|O:me|V:show|O:you|O:how to do it" },
    grammar: "세 동사 모두 <b>동사 + 사람 + 원래 모양</b> 순서예요. <b>let</b> = 하게 해 주다 (Let me ~ = 제가 ~할게요) / <b>make</b> = ~하게 만들다 / <b>help</b> = ~하는 것을 돕다. 중국어는 '<b>让</b>我帮你'도 '她<b>让</b>我笑'도 모두 让이지만, 영어는 허락이면 let, 그렇게 만드는 것이면 make로 나눠요. 사람 뒤에 <b>to를 넣지 않아요</b> → Let me <b>to</b> help ❌ / Let me help ⭕",
    dialogue: [
      { who: "A", en: "I can't find my phone.", answer: "" },
      { who: "B", en: "___ me help you.", answer: "Let" },
      { who: "A", en: "Thanks. Can you help me ___ it?", answer: "find" },
      { who: "B", en: "Sure. Here it is! It was in the fridge.", answer: "" },
      { who: "A", en: "Oh no! You always ___ me laugh.", answer: "make" },
      { who: "B", en: "Let me ___ you something funny, too.", answer: "show" }
    ],
    quizLabel: "Day 58 복습 퀴즈",
    quiz: [
      { q: "'손 씻는 거 잊지 마'를 영어로?", a: "Don't forget to wash your hands." },
      { q: "'조심해, 뜨거워'를 영어로?", a: "Be careful, it's hot." },
      { q: "'조심해'는 Do careful일까요, Be careful일까요?", a: "Be careful (상태를 시킬 때는 Be)" }
    ]
  },
  {
    day: 60,
    title: "예전과 지금 비교해 말하기 + Day 51~59 총정리",
    situation: "\"생활이 어떻게 달라졌어요?\"에 서너 문장으로 대답해요. (말하기 시험 맛보기)",
    words: [
      { en: "change", pron: "체인지", ko: "바뀌다, 바꾸다", zh: "变，改变" },
      { en: "life", pron: "라이프", ko: "삶, 생활", zh: "生活" },
      { en: "different", pron: "디퍼런트", ko: "다른", zh: "不同" },
      { en: "these days", pron: "디즈 데이즈", ko: "요즘", zh: "最近" },
      { en: "healthy", pron: "헬시", ko: "건강한, 몸에 좋은", zh: "健康" }
    ],
    sentences: [
      { en: "My life is different now.", pron: "마이 라이프 이즈 디퍼런트 나우.", ko: "제 생활은 이제 달라요.", kind: "상태", parts: "S:My life|L:is|C:different|M:now" },
      { en: "I used to be too busy.", pron: "아이 유스 투 비 투 비지.", ko: "예전에는 너무 바빴어요.", kind: "상태", parts: "S:I|A:used to|L:be|C:too busy" },
      { en: "These days, I have enough time.", pron: "디즈 데이즈, 아이 해브 이너프 타임.", ko: "요즘은 시간이 충분해요.", kind: "행동", parts: "M:These days|S:I|V:have|O:enough time" }
    ],
    challenge: { en: "I cook healthy food that my kids like.", pron: "아이 쿡 헬시 푸드 댓 마이 키즈 라이크.", ko: "아이들이 좋아하는 건강한 음식을 만들어요.", kind: "행동", parts: "S:I|V:cook|O:healthy food that my kids like" },
    grammar: "'달라진 점'을 묻는 질문은 <b>세 칸 틀</b>로 대답해요 → ① 예전: I <b>used to</b> ~ ② 지금: <b>These days</b>, I ~ ③ 느낌이나 이유: I'm happy <b>because</b> ~. 이것으로 새 문법은 거의 끝났어요. 내일부터는 배운 문법으로 상황별 문장을 늘려요.<br><b>한눈에 정리 (Day 51~59)</b> — 좀 / 하나도: some / any · 많이 / 조금: a lot of / a few / a little · 예전에는: used to · 공손하게 묻기: Do you know where ~ is? · 꾸미기: 사람 who / 물건 that / 장소 where / 때 when · 너무 / 충분히: too / enough · 시키기: Wash ~ / Don't ~ / Be ~ · 하게 하기: let / make / help + 사람 + 원래 모양",
    dialogue: [
      { who: "A", en: "Has your ___ changed a lot?", answer: "life" },
      { who: "B", en: "Yes. It's very ___ now.", answer: "different" },
      { who: "A", en: "How?", answer: "" },
      { who: "B", en: "I ___ to be too busy.", answer: "used" },
      { who: "A", en: "And now?", answer: "" },
      { who: "B", en: "___ days, I have enough time to cook.", answer: "These" }
    ],
    quizLabel: "Day 51~59 총복습 퀴즈",
    quiz: [
      { q: "(Day 51 · 하나도) '과일이 하나도 없어요'를 영어로?", a: "We don't have any fruit." },
      { q: "(Day 52 · 많이) '아이는 숙제가 많아요'를 영어로?", a: "She has a lot of homework." },
      { q: "(Day 53 · 예전에는) '예전에는 중국에 살았어요'를 영어로?", a: "I used to live in China." },
      { q: "(Day 54 · 공손하게) '약국이 어디 있는지 아세요?'를 영어로?", a: "Do you know where the pharmacy is?" },
      { q: "(Day 57 · 너무) '이 국은 너무 짜요'를 영어로?", a: "This soup is too salty." },
      { q: "(Day 59 · 하게 하기) '제가 도와줄게요'를 영어로?", a: "Let me help you." }
    ]
  },
  {
    day: 61,
    title: "학교 상담 ① 아이 학교생활 묻기",
    situation: "선생님과 상담하면서 아이가 학교에서 어떻게 지내는지 물어봐요.",
    words: [
      { en: "get along", pron: "겟 얼롱", ko: "잘 지내다, 사이좋게 지내다", zh: "相处" },
      { en: "classmate", pron: "클래스메이트", ko: "반 친구", zh: "同学" },
      { en: "shy", pron: "샤이", ko: "수줍은", zh: "害羞" },
      { en: "subject", pron: "서브젝트", ko: "과목", zh: "科目" },
      { en: "math", pron: "매스", ko: "수학", zh: "数学" }
    ],
    sentences: [
      { en: "How is she doing at school?", pron: "하우 이즈 쉬 두잉 앳 스쿨?", ko: "아이가 학교에서 어떻게 지내나요?", kind: "상태 (하는 중)", parts: "M:How|A:is|S:she|V:doing|M:at school" },
      { en: "Does she get along with her classmates?", pron: "더즈 쉬 겟 얼롱 위드 허 클래스메이츠?", ko: "반 친구들과 잘 지내나요?", kind: "행동", parts: "A:Does|S:she|V:get along|M:with her classmates" },
      { en: "What subject does she like most?", pron: "왓 서브젝트 더즈 쉬 라이크 모스트?", ko: "어떤 과목을 가장 좋아하나요?", kind: "행동", parts: "O:What subject|A:does|S:she|V:like|M:most" }
    ],
    challenge: { en: "She is a little shy at first.", pron: "쉬 이즈 어 리틀 샤이 앳 퍼스트.", ko: "아이가 처음에는 조금 수줍어해요.", kind: "상태", parts: "S:She|L:is|C:a little shy|M:at first" },
    grammar: "오늘부터는 새 문법 대신 <b>상황별 통문장</b>이에요. 상담에서는 질문 세 개만 준비하면 돼요 → ① 전체: <b>How is she doing</b> at school? ② 친구: Does she <b>get along with</b> ~? ③ 공부: <b>What subject</b> ~? 모두 배운 틀이에요 (①은 Day 14의 '하는 중', ②③은 Day 17·29의 행동 질문). 선생님 대답에 자주 나오는 말: She is doing well.(잘하고 있어요) / She needs more practice.(연습이 더 필요해요)",
    dialogue: [
      { who: "A", en: "How is she ___ at school?", answer: "doing" },
      { who: "B", en: "She is doing well. She likes ___.", answer: "math" },
      { who: "A", en: "Does she get ___ with her classmates?", answer: "along" },
      { who: "B", en: "Yes. She is a little ___, but she has good friends.", answer: "shy" },
      { who: "A", en: "Good. What ___ is hard for her?", answer: "subject" },
      { who: "B", en: "English is a little hard for her.", answer: "" }
    ],
    quizLabel: "Day 60 복습 퀴즈",
    quiz: [
      { q: "'제 생활은 이제 달라요'를 영어로?", a: "My life is different now." },
      { q: "'요즘은 시간이 충분해요'를 영어로?", a: "These days, I have enough time." },
      { q: "'예전에는 너무 바빴어요'를 영어로?", a: "I used to be too busy." }
    ]
  },
  {
    day: 62,
    title: "학교 상담 ② 걱정 말하고 조언 구하기",
    situation: "아이 영어가 걱정된다고 말하고, 집에서 어떻게 도울지 물어봐요.",
    words: [
      { en: "improve", pron: "임프루브", ko: "나아지다, 향상시키다", zh: "提高" },
      { en: "advice", pron: "어드바이스", ko: "조언", zh: "建议" },
      { en: "level", pron: "레벨", ko: "수준", zh: "水平" },
      { en: "grade", pron: "그레이드", ko: "성적, 학년", zh: "成绩，年级" },
      { en: "let me know", pron: "렛 미 노", ko: "알려 주세요", zh: "告诉我" }
    ],
    sentences: [
      { en: "I'm worried about her English.", pron: "아임 워리드 어바웃 허 잉글리시.", ko: "아이 영어가 걱정돼요.", kind: "상태", parts: "S:I|L:'m|C:worried|M:about her English" },
      { en: "How can I help her at home?", pron: "하우 캔 아이 헬프 허 앳 홈?", ko: "집에서 어떻게 도와줄 수 있을까요?", kind: "행동", parts: "M:How|A:can|S:I|V:help|O:her|M:at home" },
      { en: "Please let me know anytime.", pron: "플리즈 렛 미 노 애니타임.", ko: "언제든지 알려 주세요.", kind: "행동 (시키기)", parts: "X:Please|V:let|O:me|V:know|M:anytime" }
    ],
    challenge: { en: "Do you have any advice for me?", pron: "두 유 해브 애니 어드바이스 포 미?", ko: "저에게 해 주실 조언이 있을까요?", kind: "행동", parts: "A:Do|S:you|V:have|O:any advice|M:for me" },
    grammar: "걱정을 말할 때는 <b>I'm worried about</b> + 걱정거리. 도움을 구할 때는 <b>How can I</b> + 동사? 마지막 인사로 <b>Please let me know.</b>(알려 주세요)를 붙이면 예의 바르게 들려요. let me know는 Day 59의 let + 사람 + 원래 모양이에요. <b>advice</b>는 셀 수 없는 말이라서 an advice ❌ / advices ❌, <b>some advice / any advice</b> ⭕. 고맙다는 말은 Thank you for + 물건 → Thank you for the advice.",
    dialogue: [
      { who: "A", en: "I'm ___ about her English.", answer: "worried" },
      { who: "B", en: "Don't worry. Her ___ is okay.", answer: "level" },
      { who: "A", en: "How can I ___ her at home?", answer: "help" },
      { who: "B", en: "Reading English books every day will help.", answer: "" },
      { who: "A", en: "Thank you for the ___.", answer: "advice" },
      { who: "B", en: "You're welcome. Her grades will ___ soon.", answer: "improve" }
    ],
    quizLabel: "Day 61 복습 퀴즈",
    quiz: [
      { q: "'아이가 학교에서 어떻게 지내나요?'를 영어로?", a: "How is she doing at school?" },
      { q: "'반 친구들과 잘 지내나요?'를 영어로?", a: "Does she get along with her classmates?" },
      { q: "'~와 잘 지내다'는 get along 뒤에 무엇을 붙일까요?", a: "with (get along with)" }
    ]
  },
  {
    day: 63,
    title: "병원에서 증상 말하기",
    situation: "병원에서 어디가 아픈지, 언제부터 아팠는지 말해요.",
    words: [
      { en: "hurt", pron: "허트", ko: "아프다", zh: "疼" },
      { en: "stomach", pron: "스터먹", ko: "배", zh: "肚子" },
      { en: "headache", pron: "헤데이크", ko: "두통", zh: "头疼" },
      { en: "cough", pron: "코프", ko: "기침", zh: "咳嗽" },
      { en: "appointment", pron: "어포인트먼트", ko: "(병원) 예약", zh: "预约" }
    ],
    sentences: [
      { en: "My stomach hurts a lot.", pron: "마이 스터먹 허츠 얼랏.", ko: "배가 많이 아파요.", kind: "행동", parts: "S:My stomach|V:hurts|M:a lot" },
      { en: "I have a headache and a cough.", pron: "아이 해브 어 헤데이크 앤 어 코프.", ko: "두통이 있고 기침을 해요.", kind: "행동", parts: "S:I|V:have|O:a headache and a cough" },
      { en: "I'd like to make an appointment.", pron: "아이드 라이크 투 메이크 언 어포인트먼트.", ko: "진료 예약을 하고 싶어요.", kind: "행동", parts: "S:I|V:'d like|O:to make an appointment" }
    ],
    challenge: { en: "She has had a fever since last night.", pron: "쉬 해즈 해드 어 피버 신스 래스트 나잇.", ko: "아이가 어젯밤부터 열이 있어요.", kind: "have + 과거분사", parts: "S:She|V:has had|O:a fever|M:since last night" },
    grammar: "아픈 곳을 말하는 틀은 두 가지예요. ① <b>아픈 곳 + hurts</b> → My stomach hurt<b>s</b>. (행동 틀이라 s가 붙어요) ② <b>I have a</b> + 증상 이름 → I have a headache / a cough / a fever. 중국어 '我头疼'처럼 말하려면 ①번, '我有…'처럼 말하려면 ②번이에요. 언제부터인지는 Day 45의 <b>have had ~ since</b> / <b>for</b>. <b>I'd like to</b> = I want to의 공손한 말이에요. stomach의 ch는 'ㅋ' 소리예요.",
    dialogue: [
      { who: "A", en: "What's the problem today?", answer: "" },
      { who: "B", en: "My ___ hurts a lot.", answer: "stomach" },
      { who: "A", en: "Do you have a fever?", answer: "" },
      { who: "B", en: "No. But I have a ___ and a cough.", answer: "headache" },
      { who: "A", en: "How long have you had the ___?", answer: "cough" },
      { who: "B", en: "___ yesterday.", answer: "Since" }
    ],
    quizLabel: "Day 62 복습 퀴즈",
    quiz: [
      { q: "'아이 영어가 걱정돼요'를 영어로?", a: "I'm worried about her English." },
      { q: "'집에서 어떻게 도와줄 수 있을까요?'를 영어로?", a: "How can I help her at home?" },
      { q: "advice에 s를 붙일 수 있을까요?", a: "아니요 (셀 수 없는 말이에요)" }
    ]
  },
  {
    day: 64,
    title: "약국에서 약 사기",
    situation: "약국에서 감기약을 사고, 어떻게 먹는지 물어봐요.",
    words: [
      { en: "pill", pron: "필", ko: "알약", zh: "药片" },
      { en: "meal", pron: "밀", ko: "식사", zh: "饭，一顿饭" },
      { en: "after", pron: "애프터", ko: "~ 후에", zh: "…以后" },
      { en: "sore throat", pron: "쏘어 쓰로트", ko: "목 아픔", zh: "嗓子疼" },
      { en: "runny nose", pron: "러니 노즈", ko: "콧물", zh: "流鼻涕" }
    ],
    sentences: [
      { en: "I have a sore throat.", pron: "아이 해브 어 쏘어 쓰로트.", ko: "목이 아파요.", kind: "행동", parts: "S:I|V:have|O:a sore throat" },
      { en: "Do you have something for a cold?", pron: "두 유 해브 썸띵 포 어 콜드?", ko: "감기에 먹는 약 있나요?", kind: "행동", parts: "A:Do|S:you|V:have|O:something for a cold" },
      { en: "Take one pill after each meal.", pron: "테이크 원 필 애프터 이치 밀.", ko: "식사 후에 한 알씩 드세요.", kind: "행동 (시키기)", parts: "V:Take|O:one pill|M:after each meal" }
    ],
    challenge: { en: "How many times a day should I take it?", pron: "하우 메니 타임즈 어 데이 슈드 아이 테이크 잇?", ko: "하루에 몇 번 먹어야 하나요?", kind: "행동", parts: "M:How many times a day|A:should|S:I|V:take|O:it" },
    grammar: "약을 '먹다'는 eat가 아니라 <b>take</b>예요 → <b>take</b> medicine ⭕ / eat medicine ❌ (중국어 '吃药'와 달라요). 약을 찾을 때는 <b>something for</b> + 증상 → something for a cold / a headache. 횟수는 <b>once / twice / three times</b> + <b>a day</b>(하루에). 시간은 <b>after</b> each meal(식후) / <b>before</b> each meal(식전). cold는 '추운'도 되고 '감기'도 돼요 → I have <b>a</b> cold. (감기 걸렸어요)",
    dialogue: [
      { who: "A", en: "Hello. I have a sore ___.", answer: "throat" },
      { who: "B", en: "Do you have a ___ nose, too?", answer: "runny" },
      { who: "A", en: "Yes. Do you have something for a cold?", answer: "" },
      { who: "B", en: "Yes. Take one ___ after each meal.", answer: "pill" },
      { who: "A", en: "How many times a day?", answer: "" },
      { who: "B", en: "Three times, ___ each meal.", answer: "after" }
    ],
    quizLabel: "Day 63 복습 퀴즈",
    quiz: [
      { q: "'배가 많이 아파요'를 영어로?", a: "My stomach hurts a lot." },
      { q: "'진료 예약을 하고 싶어요'를 영어로?", a: "I'd like to make an appointment." },
      { q: "'두통이 있어요'를 I have로 말하면?", a: "I have a headache." }
    ]
  },
  {
    day: 65,
    title: "옷 가게에서",
    situation: "옷을 입어 보고, 다른 치수와 다른 색이 있는지 물어봐요.",
    words: [
      { en: "size", pron: "사이즈", ko: "치수", zh: "尺码" },
      { en: "try on", pron: "트라이 온", ko: "입어 보다", zh: "试穿" },
      { en: "color", pron: "컬러", ko: "색", zh: "颜色" },
      { en: "fit", pron: "핏", ko: "(몸에) 맞다", zh: "合身" },
      { en: "fitting room", pron: "피팅 룸", ko: "탈의실", zh: "试衣间" }
    ],
    sentences: [
      { en: "Can I try this on?", pron: "캔 아이 트라이 디스 온?", ko: "이거 입어 봐도 돼요?", kind: "행동", parts: "A:Can|S:I|V:try|O:this|V:on" },
      { en: "Do you have a bigger size?", pron: "두 유 해브 어 비거 사이즈?", ko: "더 큰 치수 있나요?", kind: "행동", parts: "A:Do|S:you|V:have|O:a bigger size" },
      { en: "It doesn't fit me.", pron: "잇 더즌트 핏 미.", ko: "저한테 안 맞아요.", kind: "행동", parts: "S:It|A:doesn't|V:fit|O:me" }
    ],
    challenge: { en: "Do you have this in another color?", pron: "두 유 해브 디스 인 어나더 컬러?", ko: "이거 다른 색도 있나요?", kind: "행동", parts: "A:Do|S:you|V:have|O:this|M:in another color" },
    grammar: "<b>try on</b>은 두 단어가 한 덩어리예요. this / it처럼 짧은 말은 <b>가운데</b>에 넣어요 → try <b>this</b> on ⭕ / try on this (어색해요). pick her up(Day 5)과 같은 규칙이에요. 치수는 Day 34의 비교를 그대로 써요 → a <b>bigger</b> size / a <b>smaller</b> size. '다른 색으로'는 <b>in</b> another color (색 앞에는 in). 살 때는 <b>I'll take it.</b>(이걸로 할게요), 안 살 때는 I'll think about it.(생각해 볼게요)",
    dialogue: [
      { who: "A", en: "Excuse me. Can I ___ this on?", answer: "try" },
      { who: "B", en: "Sure. The fitting ___ is over there.", answer: "room" },
      { who: "A", en: "It doesn't ___ me. Do you have a bigger one?", answer: "fit" },
      { who: "B", en: "Yes. Here is a bigger ___.", answer: "size" },
      { who: "A", en: "Thanks. Do you have this in another ___?", answer: "color" },
      { who: "B", en: "Yes, we have black and white.", answer: "" }
    ],
    quizLabel: "Day 64 복습 퀴즈",
    quiz: [
      { q: "'목이 아파요'를 영어로?", a: "I have a sore throat." },
      { q: "'식사 후에 한 알씩 드세요'를 영어로?", a: "Take one pill after each meal." },
      { q: "'약을 먹다'는 eat medicine일까요, take medicine일까요?", a: "take medicine" }
    ]
  },
  {
    day: 66,
    title: "교환과 환불",
    situation: "산 물건에 문제가 있어서 환불이나 교환을 요청해요.",
    words: [
      { en: "exchange", pron: "익스체인지", ko: "교환하다", zh: "换" },
      { en: "refund", pron: "리펀드", ko: "환불", zh: "退款" },
      { en: "receipt", pron: "리시트", ko: "영수증", zh: "小票，收据" },
      { en: "broken", pron: "브로큰", ko: "고장 난, 깨진", zh: "坏了" },
      { en: "return", pron: "리턴", ko: "반품하다, 돌려주다", zh: "退货" }
    ],
    sentences: [
      { en: "I'd like to return this.", pron: "아이드 라이크 투 리턴 디스.", ko: "이거 반품하고 싶어요.", kind: "행동", parts: "S:I|V:'d like|O:to return this" },
      { en: "Can I get a refund?", pron: "캔 아이 겟 어 리펀드?", ko: "환불받을 수 있나요?", kind: "행동", parts: "A:Can|S:I|V:get|O:a refund" },
      { en: "Here is my receipt.", pron: "히어 리즈 마이 리시트.", ko: "여기 영수증이요.", kind: "상태", parts: "C:Here|L:is|S:my receipt" }
    ],
    challenge: { en: "It was broken when I opened it.", pron: "잇 워즈 브로큰 웬 아이 오픈드 잇.", ko: "열어 보니 고장 나 있었어요.", kind: "상태 + 행동", parts: "S:It|L:was|C:broken|J:when|S:I|V:opened|O:it" },
    grammar: "반품할 때는 세 마디 순서로 말해요 → ① 원하는 것: <b>I'd like to return</b> this. ② 이유: It was <b>broken</b>. / It doesn't <b>fit</b>. ③ 요청: Can I <b>get a refund</b>? / Can I <b>exchange</b> it? '~로 바꾸다'는 exchange it <b>for</b> a new one. <b>receipt</b>의 p는 소리가 나지 않아요 (리시<b>트</b>). broken은 break(깨다)의 과거분사예요.",
    dialogue: [
      { who: "A", en: "Hello. I'd like to ___ this.", answer: "return" },
      { who: "B", en: "What's the problem?", answer: "" },
      { who: "A", en: "It was ___ when I opened it.", answer: "broken" },
      { who: "B", en: "I'm sorry. Do you have the ___?", answer: "receipt" },
      { who: "A", en: "Yes, here it is. Can I get a ___?", answer: "refund" },
      { who: "B", en: "Sure. Or you can ___ it for a new one.", answer: "exchange" }
    ],
    quizLabel: "Day 65 복습 퀴즈",
    quiz: [
      { q: "'이거 입어 봐도 돼요?'를 영어로?", a: "Can I try this on?" },
      { q: "'저한테 안 맞아요'를 영어로?", a: "It doesn't fit me." },
      { q: "'더 큰 치수'를 영어로?", a: "a bigger size" }
    ]
  },
  {
    day: 67,
    title: "전화로 예약하기",
    situation: "식당에 전화해서 자리를 예약하고, 바꾸거나 취소해요.",
    words: [
      { en: "reservation", pron: "레저베이션", ko: "(식당·숙소) 예약", zh: "预订" },
      { en: "book", pron: "북", ko: "예약하다", zh: "订" },
      { en: "available", pron: "어베일러블", ko: "가능한, 비어 있는", zh: "有空位，可用" },
      { en: "cancel", pron: "캔슬", ko: "취소하다", zh: "取消" },
      { en: "hold on", pron: "홀드 온", ko: "잠깐만요 (전화에서)", zh: "稍等" }
    ],
    sentences: [
      { en: "I'd like to make a reservation.", pron: "아이드 라이크 투 메이크 어 레저베이션.", ko: "예약하고 싶어요.", kind: "행동", parts: "S:I|V:'d like|O:to make a reservation" },
      { en: "Do you have a table for five?", pron: "두 유 해브 어 테이블 포 파이브?", ko: "다섯 명 자리 있나요?", kind: "행동", parts: "A:Do|S:you|V:have|O:a table for five" },
      { en: "Can I change my reservation?", pron: "캔 아이 체인지 마이 레저베이션?", ko: "예약을 바꿀 수 있나요?", kind: "행동", parts: "A:Can|S:I|V:change|O:my reservation" }
    ],
    challenge: { en: "Sorry, I have to cancel my reservation.", pron: "쏘리, 아이 해브 투 캔슬 마이 레저베이션.", ko: "죄송하지만 예약을 취소해야 해요.", kind: "행동", parts: "X:Sorry|S:I|A:have to|V:cancel|O:my reservation" },
    grammar: "예약은 말이 두 가지예요. 식당·숙소는 <b>reservation</b>, 병원·미용실처럼 사람을 만나는 약속은 <b>appointment</b>(Day 63). 둘 다 <b>make</b>와 같이 써요 → make a reservation. <b>book</b>은 '책'도 되지만 동사로는 '예약하다'예요 → book a table. 전화에서는 인원(for five), 날짜와 시간(on Saturday at six, Day 41)을 말하면 끝나요. <b>Hold on, please.</b>는 '잠깐만 기다려 주세요'예요.",
    dialogue: [
      { who: "A", en: "Hello. I'd like to make a ___.", answer: "reservation" },
      { who: "B", en: "Sure. For how many people?", answer: "" },
      { who: "A", en: "Five. Is a table ___ at six?", answer: "available" },
      { who: "B", en: "___ on, please. Yes, it is.", answer: "Hold" },
      { who: "A", en: "Great. Can I ___ it for Saturday?", answer: "book" },
      { who: "B", en: "Sure. Please call us if you need to ___.", answer: "cancel" }
    ],
    quizLabel: "Day 66 복습 퀴즈",
    quiz: [
      { q: "'이거 반품하고 싶어요'를 영어로?", a: "I'd like to return this." },
      { q: "'환불받을 수 있나요?'를 영어로?", a: "Can I get a refund?" },
      { q: "receipt에서 소리가 나지 않는 글자는?", a: "p" }
    ]
  },
  {
    day: 68,
    title: "집에 초대하기",
    situation: "이웃이나 아이 친구 엄마를 저녁 식사에 초대해요.",
    words: [
      { en: "invite", pron: "인바이트", ko: "초대하다", zh: "邀请" },
      { en: "come over", pron: "컴 오버", ko: "(집에) 놀러 오다", zh: "来家里" },
      { en: "Saturday", pron: "새터데이", ko: "토요일", zh: "星期六" },
      { en: "welcome", pron: "웰컴", ko: "환영받는", zh: "欢迎" },
      { en: "join", pron: "조인", ko: "함께하다", zh: "加入，一起" }
    ],
    sentences: [
      { en: "Can you come over this Saturday?", pron: "캔 유 컴 오버 디스 새터데이?", ko: "이번 토요일에 우리 집에 올 수 있어요?", kind: "행동", parts: "A:Can|S:you|V:come over|M:this Saturday" },
      { en: "I'd like to invite you to dinner.", pron: "아이드 라이크 투 인바이트 유 투 디너.", ko: "저녁 식사에 초대하고 싶어요.", kind: "행동", parts: "S:I|V:'d like|O:to invite you to dinner" },
      { en: "You don't have to bring anything.", pron: "유 돈트 해브 투 브링 애니띵.", ko: "아무것도 안 가져오셔도 돼요.", kind: "행동", parts: "S:You|A:don't have to|V:bring|O:anything" }
    ],
    challenge: { en: "We'd love to. What time should we come?", pron: "위드 러브 투. 왓 타임 슈드 위 컴?", ko: "좋아요. 몇 시에 가면 될까요?", kind: "행동", parts: "S:We|V:'d love|O:to|M:What time|A:should|S:we|V:come" },
    grammar: "초대는 세 단계예요 → ① 시간 되는지: <b>Are you free</b> this Saturday? ② 초대: <b>I'd like to invite you to</b> dinner. / Can you <b>come over</b>? ③ 부담 덜어 주기: <b>You don't have to</b> bring anything. (Day 26의 '안 해도 돼요') 초대를 받았을 때 좋으면 <b>I'd love to.</b> (기꺼이요) this Saturday 앞에는 on을 안 붙여요 (Day 41 규칙).",
    dialogue: [
      { who: "A", en: "Can you come ___ this Saturday?", answer: "over" },
      { who: "B", en: "Yes, I think so. Why?", answer: "" },
      { who: "A", en: "I'd like to ___ you to dinner.", answer: "invite" },
      { who: "B", en: "Thank you! Can my kids ___ us?", answer: "join" },
      { who: "A", en: "Of course. Everyone is ___.", answer: "welcome" },
      { who: "B", en: "Great. What should I bring?", answer: "" }
    ],
    quizLabel: "Day 67 복습 퀴즈",
    quiz: [
      { q: "'예약하고 싶어요'를 영어로?", a: "I'd like to make a reservation." },
      { q: "'다섯 명 자리 있나요?'를 영어로?", a: "Do you have a table for five?" },
      { q: "병원 예약은 reservation일까요, appointment일까요?", a: "appointment" }
    ]
  },
  {
    day: 69,
    title: "부드럽게 거절하기",
    situation: "초대를 받았는데 갈 수 없을 때 기분 상하지 않게 거절해요.",
    words: [
      { en: "afraid", pron: "어프레이드", ko: "(I'm afraid) 유감이지만", zh: "恐怕" },
      { en: "maybe", pron: "메이비", ko: "아마, 어쩌면", zh: "也许" },
      { en: "next time", pron: "넥스트 타임", ko: "다음에", zh: "下次" },
      { en: "another", pron: "어나더", ko: "다른, 또 하나의", zh: "另一个" },
      { en: "kind", pron: "카인드", ko: "친절한", zh: "亲切，好心" }
    ],
    sentences: [
      { en: "I'm afraid I can't make it.", pron: "아임 어프레이드 아이 캔트 메이크 잇.", ko: "죄송하지만 못 갈 것 같아요.", kind: "상태 + 행동", parts: "S:I|L:'m|C:afraid|S:I|A:can't|V:make|O:it" },
      { en: "Maybe we can meet next time.", pron: "메이비 위 캔 밋 넥스트 타임.", ko: "다음에 만나면 좋겠어요.", kind: "행동", parts: "M:Maybe|S:we|A:can|V:meet|M:next time" },
      { en: "Thank you for inviting me.", pron: "땡큐 포 인바이팅 미.", ko: "초대해 줘서 고마워요.", kind: "표현", parts: "X:Thank you|M:for inviting me" }
    ],
    challenge: { en: "How about another day? I'm free on Monday.", pron: "하우 어바웃 어나더 데이? 아임 프리 온 먼데이.", ko: "다른 날은 어때요? 월요일에 시간 돼요.", kind: "표현 + 상태", parts: "X:How about|O:another day|S:I|L:'m|C:free|M:on Monday" },
    grammar: "영어로 거절할 때 No만 말하면 차갑게 들려요. <b>세 마디</b>를 붙여요 → ① 고마움: <b>Thank you for inviting</b> me. ② 거절: <b>I'm afraid</b> I can't <b>make it</b>. ③ 다음 약속: <b>Maybe next time.</b> / <b>How about another day?</b> I'm afraid는 '무섭다'가 아니라 '유감이지만'이라는 쿠션 말이에요 (중국어 '<b>恐怕</b>'). <b>make it</b>은 '(약속에) 가다, 시간 맞추다'라는 뜻이에요. Thank you for 뒤의 동사는 <b>ing</b> 모양이에요.",
    dialogue: [
      { who: "A", en: "Can you come to my party on Friday?", answer: "" },
      { who: "B", en: "I'm ___ I can't make it. I have plans.", answer: "afraid" },
      { who: "A", en: "Oh, that's too bad.", answer: "" },
      { who: "B", en: "Thank you for ___ me. It's very kind of you.", answer: "inviting" },
      { who: "A", en: "How about ___ day?", answer: "another" },
      { who: "B", en: "___ next week. I will text you.", answer: "Maybe" }
    ],
    quizLabel: "Day 68 복습 퀴즈",
    quiz: [
      { q: "'저녁 식사에 초대하고 싶어요'를 영어로?", a: "I'd like to invite you to dinner." },
      { q: "'아무것도 안 가져오셔도 돼요'를 영어로?", a: "You don't have to bring anything." },
      { q: "초대받고 '기꺼이요' 하고 대답할 때는?", a: "I'd love to." }
    ]
  },
  {
    day: 70,
    title: "가벼운 대화 (날씨·주말) + Day 61~69 총정리",
    situation: "아는 사람을 만났을 때 날씨와 주말 이야기로 짧게 대화해요.",
    words: [
      { en: "weather", pron: "웨더", ko: "날씨", zh: "天气" },
      { en: "sunny", pron: "써니", ko: "맑은", zh: "晴朗" },
      { en: "windy", pron: "윈디", ko: "바람 부는", zh: "有风" },
      { en: "umbrella", pron: "엄브렐러", ko: "우산", zh: "雨伞" },
      { en: "by the way", pron: "바이 더 웨이", ko: "그런데, 그건 그렇고", zh: "对了" }
    ],
    sentences: [
      { en: "The weather is so nice today.", pron: "더 웨더 이즈 쏘 나이스 투데이.", ko: "오늘 날씨가 정말 좋네요.", kind: "상태", parts: "S:The weather|L:is|C:so nice|M:today" },
      { en: "It's sunny but a little windy.", pron: "잇츠 써니 벗 어 리틀 윈디.", ko: "맑은데 바람이 조금 불어요.", kind: "상태", parts: "S:It|L:'s|C:sunny but a little windy" },
      { en: "By the way, how was your weekend?", pron: "바이 더 웨이, 하우 워즈 유어 위켄드?", ko: "그런데 주말은 어떠셨어요?", kind: "상태", parts: "M:By the way|C:how|L:was|S:your weekend" }
    ],
    challenge: { en: "You should take an umbrella just in case.", pron: "유 슈드 테이크 언 엄브렐러 저스트 인 케이스.", ko: "혹시 모르니까 우산 챙기세요.", kind: "행동", parts: "S:You|A:should|V:take|O:an umbrella|M:just in case" },
    grammar: "가벼운 대화는 <b>세 박자</b>예요 → ① 날씨 한마디: The weather is so nice. ② 질문 하나: <b>By the way</b>, how was your weekend? ③ 맞장구: <b>Really?</b> / <b>That's great.</b> / <b>Me too.</b> / <b>That sounds fun.</b> 날씨는 항상 <b>It's</b>로 시작해요 → It's sunny / windy / cold / raining.<br><b>한눈에 정리 (Day 61~69)</b> — 상담: How is she doing? / I'm worried about ~ · 병원: My ~ hurts / I have a ~ · 약국: something for a cold / take medicine · 옷 가게: Can I try this on? / a bigger size · 반품: I'd like to return this / get a refund · 예약: make a reservation · 초대: I'd like to invite you / come over · 거절: I'm afraid I can't make it",
    dialogue: [
      { who: "A", en: "The ___ is so nice today.", answer: "weather" },
      { who: "B", en: "Yes! It's ___ but a little windy.", answer: "sunny" },
      { who: "A", en: "By the ___, how was your weekend?", answer: "way" },
      { who: "B", en: "It was great. We went hiking.", answer: "" },
      { who: "A", en: "Really? That sounds fun.", answer: "" },
      { who: "B", en: "But it will rain tomorrow. Take an ___.", answer: "umbrella" }
    ],
    quizLabel: "Day 61~69 총복습 퀴즈",
    quiz: [
      { q: "(Day 61 · 상담) '아이가 학교에서 어떻게 지내나요?'를 영어로?", a: "How is she doing at school?" },
      { q: "(Day 63 · 병원) '배가 많이 아파요'를 영어로?", a: "My stomach hurts a lot." },
      { q: "(Day 65 · 옷 가게) '이거 입어 봐도 돼요?'를 영어로?", a: "Can I try this on?" },
      { q: "(Day 66 · 반품) '환불받을 수 있나요?'를 영어로?", a: "Can I get a refund?" },
      { q: "(Day 67 · 예약) '예약하고 싶어요'를 영어로?", a: "I'd like to make a reservation." },
      { q: "(Day 69 · 거절) '죄송하지만 못 갈 것 같아요'를 영어로?", a: "I'm afraid I can't make it." }
    ]
  },
  {
    day: 71,
    title: "아이와 영어로 ① 아침 준비",
    situation: "아침에 아이를 깨우고 학교 갈 준비를 시켜요.",
    words: [
      { en: "get up", pron: "겟 업", ko: "(자리에서) 일어나다", zh: "起床" },
      { en: "brush", pron: "브러시", ko: "닦다, 빗다", zh: "刷" },
      { en: "teeth", pron: "티스", ko: "이 (tooth의 여럿 모양)", zh: "牙" },
      { en: "get dressed", pron: "겟 드레스트", ko: "옷을 입다", zh: "穿衣服" },
      { en: "backpack", pron: "백팩", ko: "책가방", zh: "书包" }
    ],
    sentences: [
      { en: "Time to get up, sweetie.", pron: "타임 투 겟 업, 스위티.", ko: "일어날 시간이야, 우리 딸.", kind: "표현", parts: "X:Time to get up, sweetie" },
      { en: "Brush your teeth and get dressed.", pron: "브러시 유어 티스 앤 겟 드레스트.", ko: "이 닦고 옷 입어.", kind: "행동 (시키기)", parts: "V:Brush|O:your teeth|J:and|V:get dressed" },
      { en: "Did you pack your backpack?", pron: "디 쥬 팩 유어 백팩?", ko: "책가방 챙겼어?", kind: "행동", parts: "A:Did|S:you|V:pack|O:your backpack" }
    ],
    challenge: { en: "Hurry up, or you will be late.", pron: "허리 업, 오어 유 윌 비 레이트.", ko: "서둘러, 안 그러면 늦어.", kind: "행동 (시키기) + 상태", parts: "V:Hurry up|J:or|S:you|A:will|L:be|C:late" },
    grammar: "오늘부터 열흘은 <b>집에서 아이에게 쓰는 문장</b>이에요. 매일 한 문장만 실제로 써 보세요. 아침 문장은 거의 Day 58의 '시키기' 틀이에요 → <b>Brush</b> your teeth. / <b>Get</b> dressed. <b>Time to</b> + 동사 = ~할 시간이야 (It's time to의 줄임). <b>~, or</b> … = 안 그러면 … (Hurry up, <b>or</b> you will be late.) <b>sweetie</b>는 아이를 다정하게 부르는 말이에요 (honey도 같아요). teeth는 tooth(이 하나)의 여럿 모양이에요.",
    dialogue: [
      { who: "A", en: "Good morning. Time to get ___.", answer: "up" },
      { who: "B", en: "Five more minutes, Mom.", answer: "" },
      { who: "A", en: "No. ___ your teeth and get dressed.", answer: "Brush" },
      { who: "B", en: "Okay. Where is my ___?", answer: "backpack" },
      { who: "A", en: "It's next to the door. ___ up, or you will be late.", answer: "Hurry" },
      { who: "B", en: "I'm ready! Let's go.", answer: "" }
    ],
    quizLabel: "Day 70 복습 퀴즈",
    quiz: [
      { q: "'오늘 날씨가 정말 좋네요'를 영어로?", a: "The weather is so nice today." },
      { q: "'그런데 주말은 어떠셨어요?'를 영어로?", a: "By the way, how was your weekend?" },
      { q: "날씨를 말할 때 문장은 무엇으로 시작할까요?", a: "It's (It's sunny.)" }
    ]
  },
  {
    day: 72,
    title: "아이와 영어로 ② \"학교 어땠어?\"",
    situation: "학교에서 돌아온 아이에게 오늘 하루를 물어봐요.",
    words: [
      { en: "happen", pron: "해픈", ko: "(일이) 일어나다", zh: "发生" },
      { en: "special", pron: "스페셜", ko: "특별한", zh: "特别" },
      { en: "lunch", pron: "런치", ko: "점심", zh: "午饭" },
      { en: "play", pron: "플레이", ko: "놀다", zh: "玩" },
      { en: "interesting", pron: "인터레스팅", ko: "흥미로운, 재미있는", zh: "有趣" }
    ],
    sentences: [
      { en: "How was school today?", pron: "하우 워즈 스쿨 투데이?", ko: "오늘 학교 어땠어?", kind: "상태", parts: "C:How|L:was|S:school|M:today" },
      { en: "What did you learn today?", pron: "왓 디 쥬 런 투데이?", ko: "오늘 뭐 배웠어?", kind: "행동", parts: "O:What|A:did|S:you|V:learn|M:today" },
      { en: "Did anything special happen?", pron: "디드 애니띵 스페셜 해픈?", ko: "특별한 일 있었어?", kind: "행동", parts: "A:Did|S:anything special|V:happen" }
    ],
    challenge: { en: "Who did you play with at lunch?", pron: "후 디 쥬 플레이 위드 앳 런치?", ko: "점심때 누구랑 놀았어?", kind: "행동", parts: "O:Who|A:did|S:you|V:play with|M:at lunch" },
    grammar: "\"How was school?\"만 물으면 아이는 \"Good.\" 한마디로 끝내요. <b>구체적으로</b> 물으면 대화가 길어져요 → <b>What</b> did you learn? / <b>Who</b> did you play with? / Did <b>anything special</b> happen? 모두 지난 일이라서 <b>was / did</b>를 써요 (Day 18·19·29). 꾸미는 말이 뒤에 오는 것도 눈여겨보세요 → anything <b>special</b> (special anything ❌). 아이 대답에는 맞장구를 쳐 주세요 → Really? / That's interesting!",
    dialogue: [
      { who: "A", en: "How ___ school today?", answer: "was" },
      { who: "B", en: "It was good.", answer: "" },
      { who: "A", en: "What did you ___ today?", answer: "learn" },
      { who: "B", en: "We learned about animals. It was ___.", answer: "interesting" },
      { who: "A", en: "Nice. Who did you ___ with?", answer: "play" },
      { who: "B", en: "I played with my friends after ___.", answer: "lunch" }
    ],
    quizLabel: "Day 71 복습 퀴즈",
    quiz: [
      { q: "'이 닦고 옷 입어'를 영어로?", a: "Brush your teeth and get dressed." },
      { q: "'책가방 챙겼어?'를 영어로?", a: "Did you pack your backpack?" },
      { q: "'일어날 시간이야'를 Time to로 말하면?", a: "Time to get up." }
    ]
  },
  {
    day: 73,
    title: "아이와 영어로 ③ 숙제 봐 주기",
    situation: "아이 숙제를 같이 보면서 도와줘요.",
    words: [
      { en: "problem", pron: "프라블럼", ko: "문제", zh: "题，问题" },
      { en: "difficult", pron: "디피컬트", ko: "어려운", zh: "难" },
      { en: "correct", pron: "커렉트", ko: "맞는, 올바른", zh: "正确" },
      { en: "mistake", pron: "미스테이크", ko: "실수", zh: "错误" },
      { en: "almost", pron: "올모스트", ko: "거의", zh: "差不多，差一点" }
    ],
    sentences: [
      { en: "Do you have any homework today?", pron: "두 유 해브 애니 홈워크 투데이?", ko: "오늘 숙제 있어?", kind: "행동", parts: "A:Do|S:you|V:have|O:any homework|M:today" },
      { en: "Let's do it together.", pron: "렛츠 두 잇 투게더.", ko: "같이 해 보자.", kind: "행동 (같이 하기)", parts: "X:Let's|V:do|O:it|M:together" },
      { en: "It's okay to make mistakes.", pron: "잇츠 오케이 투 메이크 미스테익스.", ko: "틀려도 괜찮아.", kind: "상태", parts: "S:It|L:'s|C:okay|M:to make mistakes" }
    ],
    challenge: { en: "This problem is difficult, so let me help.", pron: "디스 프라블럼 이즈 디피컬트, 쏘 렛 미 헬프.", ko: "이 문제는 어려우니까 내가 도와줄게.", kind: "상태 + 행동 (시키기)", parts: "S:This problem|L:is|C:difficult|J:so|V:let|O:me|V:help" },
    grammar: "아이가 틀렸을 때 Wrong!(틀렸어) 대신 <b>Almost!</b>(거의 맞았어) / <b>Try again.</b>(다시 해 봐)라고 말해 주세요. 영어권 부모와 선생님이 많이 쓰는 말이에요. <b>It's okay to</b> + 동사 = ~해도 괜찮아. '실수하다'는 do가 아니라 <b>make</b> a mistake예요 (중국어 '<b>犯</b>错'처럼 짝이 정해져 있어요). 엄마도 모르는 문제는 <b>Let's find out together.</b>(같이 알아보자)라고 하면 돼요.",
    dialogue: [
      { who: "A", en: "Do you have any ___ today?", answer: "homework" },
      { who: "B", en: "Yes. But this problem is too ___.", answer: "difficult" },
      { who: "A", en: "Let me see. Let's do it together.", answer: "" },
      { who: "B", en: "Is this ___?", answer: "correct" },
      { who: "A", en: "___! Try again.", answer: "Almost" },
      { who: "B", en: "Oh, I see my ___.", answer: "mistake" }
    ],
    quizLabel: "Day 72 복습 퀴즈",
    quiz: [
      { q: "'오늘 학교 어땠어?'를 영어로?", a: "How was school today?" },
      { q: "'오늘 뭐 배웠어?'를 영어로?", a: "What did you learn today?" },
      { q: "'특별한 일'은 special anything일까요, anything special일까요?", a: "anything special" }
    ]
  },
  {
    day: 74,
    title: "아이와 영어로 ④ 칭찬하고 격려하기",
    situation: "아이가 열심히 했을 때 칭찬하고, 힘들어할 때 응원해요.",
    words: [
      { en: "proud", pron: "프라우드", ko: "자랑스러운", zh: "骄傲，自豪" },
      { en: "job", pron: "잡", ko: "일 (Great job! 잘했어!)", zh: "工作（做得好）" },
      { en: "hard", pron: "하드", ko: "열심히, 어려운", zh: "努力，难" },
      { en: "give up", pron: "기브 업", ko: "포기하다", zh: "放弃" },
      { en: "believe", pron: "빌리브", ko: "믿다", zh: "相信" }
    ],
    sentences: [
      { en: "I'm so proud of you.", pron: "아임 쏘 프라우드 오브 유.", ko: "네가 정말 자랑스러워.", kind: "상태", parts: "S:I|L:'m|C:so proud|M:of you" },
      { en: "You did a great job.", pron: "유 디드 어 그레이트 잡.", ko: "정말 잘했어.", kind: "행동", parts: "S:You|V:did|O:a great job" },
      { en: "You worked really hard.", pron: "유 워크트 리얼리 하드.", ko: "정말 열심히 했구나.", kind: "행동", parts: "S:You|V:worked|M:really hard" }
    ],
    challenge: { en: "Don't give up. I believe in you.", pron: "돈트 기브 업. 아이 빌리브 인 유.", ko: "포기하지 마. 엄마는 널 믿어.", kind: "행동 (시키기) + 행동", parts: "A:Don't|V:give up|S:I|V:believe|M:in you" },
    grammar: "칭찬은 결과보다 <b>노력</b>을 말해 주면 더 힘이 돼요 → You are smart.(똑똑하구나)보다 You <b>worked hard</b>.(열심히 했구나). <b>proud of</b> + 사람 = ~가 자랑스럽다. <b>believe in</b> + 사람 = 그 사람을 믿고 응원하다 (believe you는 '네 말을 믿는다'는 뜻이라 달라요). <b>hard</b>는 뜻이 두 가지예요 → It's hard.(어려워) / work hard(열심히 일하다). 짧은 칭찬: Good job! / Well done! / Nice try!(잘 시도했어)",
    dialogue: [
      { who: "A", en: "Mom, I finished my book report.", answer: "" },
      { who: "B", en: "Wow! You did a great ___.", answer: "job" },
      { who: "A", en: "But it was really difficult.", answer: "" },
      { who: "B", en: "I know. You worked very ___.", answer: "hard" },
      { who: "A", en: "I wanted to give ___.", answer: "up" },
      { who: "B", en: "But you didn't. I'm so ___ of you.", answer: "proud" }
    ],
    quizLabel: "Day 73 복습 퀴즈",
    quiz: [
      { q: "'같이 해 보자'를 영어로?", a: "Let's do it together." },
      { q: "'틀려도 괜찮아'를 영어로?", a: "It's okay to make mistakes." },
      { q: "아이가 거의 맞혔을 때 해 주는 한마디는?", a: "Almost! Try again." }
    ]
  },
  {
    day: 75,
    title: "아이와 영어로 ⑤ 같이 요리하기",
    situation: "아이와 저녁을 만들면서 섞기, 넣기, 맛보기를 시켜요.",
    words: [
      { en: "cut", pron: "컷", ko: "자르다", zh: "切" },
      { en: "mix", pron: "믹스", ko: "섞다", zh: "搅拌" },
      { en: "add", pron: "애드", ko: "넣다, 더하다", zh: "加" },
      { en: "salt", pron: "솔트", ko: "소금", zh: "盐" },
      { en: "taste", pron: "테이스트", ko: "맛보다, 맛", zh: "尝，味道" }
    ],
    sentences: [
      { en: "Can you help me cook?", pron: "캔 유 헬프 미 쿡?", ko: "요리하는 것 좀 도와줄래?", kind: "행동", parts: "A:Can|S:you|V:help|O:me|V:cook" },
      { en: "Mix the eggs and add salt.", pron: "믹스 디 에그즈 앤 애드 솔트.", ko: "달걀을 섞고 소금을 넣어.", kind: "행동 (시키기)", parts: "V:Mix|O:the eggs|J:and|V:add|O:salt" },
      { en: "Let's taste it together.", pron: "렛츠 테이스트 잇 투게더.", ko: "같이 맛보자.", kind: "행동 (같이 하기)", parts: "X:Let's|V:taste|O:it|M:together" }
    ],
    challenge: { en: "Be careful when you cut the vegetables.", pron: "비 케어풀 웬 유 컷 더 베지터블즈.", ko: "채소 자를 때 조심해.", kind: "상태 (시키기) + 행동", parts: "L:Be|C:careful|J:when|S:you|V:cut|O:the vegetables" },
    grammar: "요리 문장은 손으로 하는 행동이라 몸으로 외워져요. 순서 말을 붙이면 더 좋아요 → <b>First</b>, cut. <b>Then</b>, mix. <b>Finally</b>, taste. 요리 동사 네 개: <b>cut</b>(자르다) · <b>mix</b>(섞다) · <b>add</b>(넣다) · <b>taste</b>(맛보다). 맛을 물을 때는 <b>How does it taste?</b> → It tastes good / salty / sweet. (Day 48의 look처럼 taste 뒤에 상태 말이 바로 와요.) vegetable은 '베지터블'로 세 조각으로 읽어요.",
    dialogue: [
      { who: "A", en: "Can you ___ me cook dinner?", answer: "help" },
      { who: "B", en: "Sure! What should I do?", answer: "" },
      { who: "A", en: "___ the eggs, please.", answer: "Mix" },
      { who: "B", en: "Okay. Should I ___ some salt?", answer: "add" },
      { who: "A", en: "Yes, just a little. Now let's ___ it.", answer: "taste" },
      { who: "B", en: "Yum! It's delicious.", answer: "" }
    ],
    quizLabel: "Day 74 복습 퀴즈",
    quiz: [
      { q: "'네가 정말 자랑스러워'를 영어로?", a: "I'm so proud of you." },
      { q: "'정말 열심히 했구나'를 영어로?", a: "You worked really hard." },
      { q: "'포기하지 마'를 영어로?", a: "Don't give up." }
    ]
  },
  {
    day: 76,
    title: "아이와 영어로 ⑥ 책과 영상 이야기",
    situation: "아이가 읽은 책이나 본 영상에 대해 물어봐요.",
    words: [
      { en: "story", pron: "스토리", ko: "이야기", zh: "故事" },
      { en: "character", pron: "캐릭터", ko: "등장인물", zh: "人物，角色" },
      { en: "part", pron: "파트", ko: "부분", zh: "部分" },
      { en: "ending", pron: "엔딩", ko: "결말", zh: "结局" },
      { en: "boring", pron: "보링", ko: "지루한", zh: "无聊" }
    ],
    sentences: [
      { en: "What is the story about?", pron: "왓 이즈 더 스토리 어바웃?", ko: "무슨 이야기야?", kind: "상태", parts: "C:What|L:is|S:the story|C:about" },
      { en: "Who is your favorite character?", pron: "후 이즈 유어 페이버릿 캐릭터?", ko: "가장 좋아하는 인물이 누구야?", kind: "상태", parts: "C:Who|L:is|S:your favorite character" },
      { en: "What was the best part?", pron: "왓 워즈 더 베스트 파트?", ko: "어느 부분이 제일 좋았어?", kind: "상태", parts: "C:What|L:was|S:the best part" }
    ],
    challenge: { en: "I liked the ending, but it was sad.", pron: "아이 라익트 디 엔딩, 벗 잇 워즈 새드.", ko: "결말은 좋았는데 슬펐어.", kind: "행동 + 상태", parts: "S:I|V:liked|O:the ending|J:but|S:it|L:was|C:sad" },
    grammar: "책 이야기는 질문 <b>세 개</b>면 돼요 → ① 내용: What is it <b>about</b>? ② 인물: Who is your <b>favorite character</b>? ③ 느낌: What was <b>the best part</b>? 아이가 영어로 대답하기 어려워하면 한국어로 대답해도 괜찮아요. 엄마가 영어로 묻는 것만으로도 충분해요. <b>boring</b>(지루한)과 <b>bored</b>(지루해하는)를 구분해요 → The book is boring. / I'm bored. character의 ch는 'ㅋ' 소리예요.",
    dialogue: [
      { who: "A", en: "What are you reading?", answer: "" },
      { who: "B", en: "A ___ about a dog.", answer: "story" },
      { who: "A", en: "Who is your favorite ___?", answer: "character" },
      { who: "B", en: "The dog! He is funny.", answer: "" },
      { who: "A", en: "What was the best ___?", answer: "part" },
      { who: "B", en: "The ___. It was not boring at all.", answer: "ending" }
    ],
    quizLabel: "Day 75 복습 퀴즈",
    quiz: [
      { q: "'요리하는 것 좀 도와줄래?'를 영어로?", a: "Can you help me cook?" },
      { q: "'같이 맛보자'를 영어로?", a: "Let's taste it together." },
      { q: "'달걀을 섞고 소금을 넣어'를 영어로?", a: "Mix the eggs and add salt." }
    ]
  },
  {
    day: 77,
    title: "아이와 영어로 ⑦ 주말 계획 세우기",
    situation: "주말에 어디 갈지 아이에게 고르게 해요.",
    words: [
      { en: "zoo", pron: "주", ko: "동물원", zh: "动物园" },
      { en: "museum", pron: "뮤지엄", ko: "박물관", zh: "博物馆" },
      { en: "movie", pron: "무비", ko: "영화", zh: "电影" },
      { en: "choose", pron: "추즈", ko: "고르다", zh: "选" },
      { en: "excited", pron: "익사이티드", ko: "신난, 기대되는", zh: "兴奋，期待" }
    ],
    sentences: [
      { en: "Where do you want to go?", pron: "웨어 두 유 원 투 고?", ko: "어디 가고 싶어?", kind: "행동", parts: "M:Where|A:do|S:you|V:want|O:to go" },
      { en: "We can go to the zoo.", pron: "위 캔 고 투 더 주.", ko: "동물원에 갈 수 있어.", kind: "행동", parts: "S:We|A:can|V:go|M:to the zoo" },
      { en: "You can choose this time.", pron: "유 캔 추즈 디스 타임.", ko: "이번에는 네가 골라.", kind: "행동", parts: "S:You|A:can|V:choose|M:this time" }
    ],
    challenge: { en: "If it rains, let's watch a movie instead.", pron: "이프 잇 레인즈, 렛츠 와치 어 무비 인스테드.", ko: "비가 오면 대신 영화 보자.", kind: "행동 + 행동 (같이 하기)", parts: "J:If|S:it|V:rains|X:let's|V:watch|O:a movie|M:instead" },
    grammar: "계획 세우기는 배운 문법이 다 모여요 → 물어보기: Where do you <b>want to</b> go? (Day 27) / 제안: We <b>can</b> go to ~. / <b>How about</b> the zoo? (Day 37) / 조건: <b>If</b> it rains, ~ (Day 38). <b>excited</b>(신난)는 사람 기분에, <b>exciting</b>(신나는)은 물건이나 일에 써요 → I'm excit<b>ed</b>. / The zoo is excit<b>ing</b>. Day 76의 bored / boring과 같은 규칙이에요.",
    dialogue: [
      { who: "A", en: "Where do you ___ to go this weekend?", answer: "want" },
      { who: "B", en: "Can we go to the ___?", answer: "zoo" },
      { who: "A", en: "Sure. Or the museum. You can ___.", answer: "choose" },
      { who: "B", en: "The zoo! I'm so ___.", answer: "excited" },
      { who: "A", en: "If it rains, let's watch a ___ instead.", answer: "movie" },
      { who: "B", en: "Okay, Mom.", answer: "" }
    ],
    quizLabel: "Day 76 복습 퀴즈",
    quiz: [
      { q: "'무슨 이야기야?'를 영어로?", a: "What is the story about?" },
      { q: "'어느 부분이 제일 좋았어?'를 영어로?", a: "What was the best part?" },
      { q: "'그 책은 지루해'는 The book is bored일까요, boring일까요?", a: "boring" }
    ]
  },
  {
    day: 78,
    title: "아이와 영어로 ⑧ 집안 규칙 말하기",
    situation: "숙제 먼저, 방 정리, TV 시간 같은 규칙을 말해요.",
    words: [
      { en: "rule", pron: "룰", ko: "규칙", zh: "规则" },
      { en: "tidy up", pron: "타이디 업", ko: "정리하다", zh: "收拾" },
      { en: "room", pron: "룸", ko: "방", zh: "房间" },
      { en: "bedtime", pron: "베드타임", ko: "잘 시간", zh: "睡觉时间" },
      { en: "first", pron: "퍼스트", ko: "먼저, 첫째", zh: "先，第一" }
    ],
    sentences: [
      { en: "Please tidy up your room.", pron: "플리즈 타이디 업 유어 룸.", ko: "방 좀 정리해 줘.", kind: "행동 (시키기)", parts: "X:Please|V:tidy up|O:your room" },
      { en: "Homework first, then you can play.", pron: "홈워크 퍼스트, 덴 유 캔 플레이.", ko: "숙제 먼저 하고, 그다음에 놀아.", kind: "행동", parts: "X:Homework first|M:then|S:you|A:can|V:play" },
      { en: "It's almost bedtime, so stop now.", pron: "잇츠 올모스트 베드타임, 쏘 스탑 나우.", ko: "이제 곧 잘 시간이니까 그만해.", kind: "상태 + 행동 (시키기)", parts: "S:It|L:'s|M:almost|C:bedtime|J:so|V:stop|M:now" }
    ],
    challenge: { en: "That's the rule. Thirty minutes of TV only.", pron: "댓츠 더 룰. 써티 미니츠 오브 티비 온리.", ko: "그게 규칙이야. TV는 30분만.", kind: "상태", parts: "S:That|L:'s|C:the rule|X:Thirty minutes of TV only" },
    grammar: "규칙은 짧고 분명하게 말해요. <b>~ first, then</b> … = ~ 먼저, 그다음에 … (Homework <b>first</b>, <b>then</b> you can play.) 허락은 <b>You can</b> ~, 금지는 <b>You can't</b> ~ / <b>No</b> + 물건 (No TV today.). 시간을 줄 때는 <b>Five more minutes.</b>(5분만 더) 화난 말투 대신 <b>That's the rule.</b>(그게 규칙이야)이라고 차분하게 말하면 돼요. tidy up도 pick up처럼 가운데에 넣을 수 있어요 → tidy <b>it</b> up.",
    dialogue: [
      { who: "A", en: "Mom, can I watch TV?", answer: "" },
      { who: "B", en: "Homework ___, then you can watch.", answer: "first" },
      { who: "A", en: "I ___ finished it.", answer: "already" },
      { who: "B", en: "Good. Then ___ up your room, too.", answer: "tidy" },
      { who: "A", en: "Okay. How long can I watch?", answer: "" },
      { who: "B", en: "Thirty minutes. That's the ___.", answer: "rule" }
    ],
    quizLabel: "Day 77 복습 퀴즈",
    quiz: [
      { q: "'어디 가고 싶어?'를 영어로?", a: "Where do you want to go?" },
      { q: "'이번에는 네가 골라'를 영어로?", a: "You can choose this time." },
      { q: "'나 신나'는 I'm exciting일까요, I'm excited일까요?", a: "I'm excited" }
    ]
  },
  {
    day: 79,
    title: "아이와 영어로 ⑨ 잠자리 대화",
    situation: "자기 전에 하루를 묻고, 안아 주고, 잘 자라고 인사해요.",
    words: [
      { en: "dream", pron: "드림", ko: "꿈", zh: "梦" },
      { en: "hug", pron: "허그", ko: "포옹, 안아 주다", zh: "拥抱" },
      { en: "light", pron: "라이트", ko: "불, 전등", zh: "灯" },
      { en: "blanket", pron: "블랭킷", ko: "이불, 담요", zh: "被子，毯子" },
      { en: "goodnight", pron: "굿나잇", ko: "잘 자", zh: "晚安" }
    ],
    sentences: [
      { en: "Did you have a good day?", pron: "디 쥬 해브 어 굿 데이?", ko: "오늘 좋은 하루였어?", kind: "행동", parts: "A:Did|S:you|V:have|O:a good day" },
      { en: "Give me a hug.", pron: "기브 미 어 허그.", ko: "안아 줘.", kind: "행동 (시키기)", parts: "V:Give|O:me|O:a hug" },
      { en: "Goodnight, and sweet dreams.", pron: "굿나잇, 앤 스윗 드림즈.", ko: "잘 자, 좋은 꿈 꿔.", kind: "표현", parts: "X:Goodnight, and sweet dreams" }
    ],
    challenge: { en: "I love you. See you in the morning.", pron: "아이 러브 유. 씨 유 인 더 모닝.", ko: "사랑해. 아침에 보자.", kind: "행동", parts: "S:I|V:love|O:you|V:See|O:you|M:in the morning" },
    grammar: "잠자리 문장은 매일 똑같이 반복하기 때문에 영어 습관을 들이기 가장 좋아요. 오늘 밤부터 <b>Goodnight, sweet dreams.</b> 한 문장만 해 보세요. <b>Give me</b> + 물건 = ~을 줘 (Give me a hug. / Give me five. 하이파이브!) 불은 <b>turn off</b> the light(끄다, Day 58) / <b>turn on</b> the light(켜다). '꿈을 꾸다'는 <b>have</b> a dream이에요 (중국어 '<b>做</b>梦'처럼 make를 쓰지 않아요).",
    dialogue: [
      { who: "A", en: "Did you have a good ___?", answer: "day" },
      { who: "B", en: "Yes. It was fun.", answer: "" },
      { who: "A", en: "Good. Give me a ___.", answer: "hug" },
      { who: "B", en: "Mom, can you turn off the ___?", answer: "light" },
      { who: "A", en: "Sure. Here is your ___.", answer: "blanket" },
      { who: "B", en: "Thanks. ___, Mom.", answer: "Goodnight" }
    ],
    quizLabel: "Day 78 복습 퀴즈",
    quiz: [
      { q: "'방 좀 정리해 줘'를 영어로?", a: "Please tidy up your room." },
      { q: "'숙제 먼저 하고, 그다음에 놀아'를 영어로?", a: "Homework first, then you can play." },
      { q: "'5분만 더'를 영어로?", a: "Five more minutes." }
    ]
  },
  {
    day: 80,
    title: "아이와 5분 영어 시간 + Day 71~79 총정리",
    situation: "하루 5분, 아이와 영어로만 말하는 시간을 만들어요.",
    words: [
      { en: "turn", pron: "턴", ko: "차례", zh: "轮到，次序" },
      { en: "repeat", pron: "리피트", ko: "따라 말하다, 반복하다", zh: "重复，跟读" },
      { en: "pronounce", pron: "프러나운스", ko: "발음하다", zh: "发音" },
      { en: "teach", pron: "티치", ko: "가르치다", zh: "教" },
      { en: "slow down", pron: "슬로 다운", ko: "천천히 하다", zh: "慢一点" }
    ],
    sentences: [
      { en: "Let's speak English for five minutes.", pron: "렛츠 스픽 잉글리시 포 파이브 미니츠.", ko: "5분 동안 영어로 말하자.", kind: "행동 (같이 하기)", parts: "X:Let's|V:speak|O:English|M:for five minutes" },
      { en: "Can you teach me this word?", pron: "캔 유 티치 미 디스 워드?", ko: "이 단어 좀 가르쳐 줄래?", kind: "행동", parts: "A:Can|S:you|V:teach|O:me|O:this word" },
      { en: "It's your turn now.", pron: "잇츠 유어 턴 나우.", ko: "이제 네 차례야.", kind: "상태", parts: "S:It|L:'s|C:your turn|M:now" }
    ],
    challenge: { en: "How do you pronounce this word?", pron: "하우 두 유 프러나운스 디스 워드?", ko: "이 단어는 어떻게 발음해?", kind: "행동", parts: "M:How|A:do|S:you|V:pronounce|O:this word" },
    grammar: "아이와 영어 시간을 할 때는 엄마가 선생님이 되지 않아도 돼요. 오히려 <b>아이에게 물어보세요</b> → Can you <b>teach</b> me? / How do you <b>pronounce</b> this? 아이는 가르치면서 더 잘 배우고, 엄마가 틀려도 계속 말하는 모습을 보게 돼요. 못 알아들으면 <b>Slow down, please.</b> / Can you say that again? (Day 25)<br><b>한눈에 정리 (Day 71~79)</b> — 아침: Time to get up / Hurry up · 하교: How was school? / What did you learn? · 숙제: Let's do it together / Almost! · 칭찬: I'm proud of you / You worked hard · 요리: Mix, add, taste · 책: What is it about? · 주말: Where do you want to go? · 규칙: Homework first, then ~ · 잠자리: Goodnight, sweet dreams",
    dialogue: [
      { who: "A", en: "Let's speak English for five ___.", answer: "minutes" },
      { who: "B", en: "Okay, Mom. You go first.", answer: "" },
      { who: "A", en: "How do you ___ this word?", answer: "pronounce" },
      { who: "B", en: "\"Vegetable.\" ___ after me.", answer: "Repeat" },
      { who: "A", en: "Vegetable. Thank you for ___ me.", answer: "teaching" },
      { who: "B", en: "Good job, Mom! Now it's my ___.", answer: "turn" }
    ],
    quizLabel: "Day 71~79 총복습 퀴즈",
    quiz: [
      { q: "(Day 71 · 아침) '이 닦고 옷 입어'를 영어로?", a: "Brush your teeth and get dressed." },
      { q: "(Day 72 · 하교) '오늘 학교 어땠어?'를 영어로?", a: "How was school today?" },
      { q: "(Day 73 · 숙제) '같이 해 보자'를 영어로?", a: "Let's do it together." },
      { q: "(Day 74 · 칭찬) '네가 정말 자랑스러워'를 영어로?", a: "I'm so proud of you." },
      { q: "(Day 78 · 규칙) '방 좀 정리해 줘'를 영어로?", a: "Please tidy up your room." },
      { q: "(Day 79 · 잠자리) '안아 줘'를 영어로?", a: "Give me a hug." }
    ]
  },
  {
    day: 81,
    title: "말하기 연습 ① 1분 자기소개",
    situation: "질문: \"Please introduce yourself.\" (자기소개를 해 주세요.)",
    words: [
      { en: "introduce", pron: "인트로듀스", ko: "소개하다", zh: "介绍" },
      { en: "myself", pron: "마이셀프", ko: "나 자신", zh: "我自己" },
      { en: "originally", pron: "오리지널리", ko: "원래", zh: "原来，原本" },
      { en: "raise", pron: "레이즈", ko: "(아이를) 키우다", zh: "养育" },
      { en: "goal", pron: "골", ko: "목표", zh: "目标" }
    ],
    sentences: [
      { en: "Let me introduce myself.", pron: "렛 미 인트로듀스 마이셀프.", ko: "제 소개를 할게요.", kind: "행동 (시키기)", parts: "V:Let|O:me|V:introduce|O:myself" },
      { en: "I'm originally from China.", pron: "아임 오리지널리 프롬 차이나.", ko: "저는 원래 중국 출신이에요.", kind: "상태", parts: "S:I|L:'m|M:originally|C:from China" },
      { en: "My goal is to speak English.", pron: "마이 골 이즈 투 스픽 잉글리시.", ko: "제 목표는 영어로 말하는 거예요.", kind: "상태", parts: "S:My goal|L:is|C:to speak English" }
    ],
    challenge: { en: "I'm raising my kids and studying English.", pron: "아임 레이징 마이 키즈 앤 스터딩 잉글리시.", ko: "아이들을 키우면서 영어를 공부하고 있어요.", kind: "상태 (하는 중)", parts: "S:I|V:'m raising|O:my kids|J:and|V:studying|O:English" },
    grammar: "오늘부터는 <b>질문에 길게 대답하는 연습</b>이에요. 방법: 위의 질문을 보고 → 틀에 내 이야기를 넣어 → 소리 내어 3번 말해요. 폰으로 <b>녹음해서 들어 보면</b> 가장 빨리 늘어요. 자기소개는 <b>네 칸 틀</b> → ① 시작: Let me introduce myself. ② 출신과 사는 곳: I'm originally from ~, but I live in ~. ③ 하는 일: I'm ~ing. ④ 목표: My goal is to ~. 이름, 숫자, 하는 일은 내 것으로 바꿔 말하세요.",
    dialogue: [
      { who: "A", en: "Please ___ yourself.", answer: "introduce" },
      { who: "B", en: "Sure. Let me introduce ___.", answer: "myself" },
      { who: "A", en: "Where are you from?", answer: "" },
      { who: "B", en: "I'm ___ from China, but I live in Korea.", answer: "originally" },
      { who: "A", en: "What do you do?", answer: "" },
      { who: "B", en: "I'm ___ my kids. My goal is to speak English.", answer: "raising" }
    ],
    quizLabel: "Day 80 복습 퀴즈",
    quiz: [
      { q: "'5분 동안 영어로 말하자'를 영어로?", a: "Let's speak English for five minutes." },
      { q: "'이제 네 차례야'를 영어로?", a: "It's your turn now." },
      { q: "'이 단어는 어떻게 발음해?'를 영어로?", a: "How do you pronounce this word?" }
    ]
  },
  {
    day: 82,
    title: "말하기 연습 ② 가족 소개",
    situation: "질문: \"Tell me about your family.\" (가족에 대해 말해 주세요.)",
    words: [
      { en: "member", pron: "멤버", ko: "구성원", zh: "成员" },
      { en: "oldest", pron: "올디스트", ko: "첫째의, 가장 나이 많은", zh: "最大的" },
      { en: "youngest", pron: "영기스트", ko: "막내의, 가장 어린", zh: "最小的" },
      { en: "cute", pron: "큐트", ko: "귀여운", zh: "可爱" },
      { en: "talkative", pron: "토커티브", ko: "말이 많은", zh: "话多" }
    ],
    sentences: [
      { en: "There are five members in my family.", pron: "데어 라 파이브 멤버즈 인 마이 패밀리.", ko: "우리 가족은 다섯 명이에요.", kind: "상태", parts: "X:There|L:are|S:five members|M:in my family" },
      { en: "My oldest daughter likes reading.", pron: "마이 올디스트 도터 라익스 리딩.", ko: "첫째 딸은 책 읽기를 좋아해요.", kind: "행동", parts: "S:My oldest daughter|V:likes|O:reading" },
      { en: "My youngest is very cute.", pron: "마이 영기스트 이즈 베리 큐트.", ko: "막내는 아주 귀여워요.", kind: "상태", parts: "S:My youngest|L:is|C:very cute" }
    ],
    challenge: { en: "We are very close, and we talk a lot.", pron: "위 아 베리 클로스, 앤 위 토크 얼랏.", ko: "우리는 아주 가깝고 이야기를 많이 해요.", kind: "상태 + 행동", parts: "S:We|L:are|C:very close|J:and|S:we|V:talk|M:a lot" },
    grammar: "가족 소개 <b>네 칸 틀</b> → ① 몇 명: <b>There are</b> ~ members in my family. (Day 31) ② 한 사람씩: My <b>oldest</b> ~ / My <b>youngest</b> ~ (Day 35의 '가장') ③ 좋아하는 것: She <b>likes</b> ~ing. (Day 44) ④ 분위기: We are very close. 여기서 <b>close</b>(클로<b>스</b>)는 '가까운'이에요. '닫다'(클로<b>즈</b>, Day 54)와 글자는 같고 끝소리가 달라요. 숫자와 내용은 우리 집에 맞게 바꿔 말하세요.",
    dialogue: [
      { who: "A", en: "Tell me ___ your family.", answer: "about" },
      { who: "B", en: "There are five ___ in my family.", answer: "members" },
      { who: "A", en: "Tell me about your kids.", answer: "" },
      { who: "B", en: "My ___ daughter likes reading.", answer: "oldest" },
      { who: "A", en: "And the youngest?", answer: "" },
      { who: "B", en: "My ___ is very cute and talkative.", answer: "youngest" }
    ],
    quizLabel: "Day 81 복습 퀴즈",
    quiz: [
      { q: "'제 소개를 할게요'를 영어로?", a: "Let me introduce myself." },
      { q: "'저는 원래 중국 출신이에요'를 영어로?", a: "I'm originally from China." },
      { q: "'제 목표는 영어로 말하는 거예요'를 영어로?", a: "My goal is to speak English." }
    ]
  },
  {
    day: 83,
    title: "말하기 연습 ③ 우리 집 소개",
    situation: "질문: \"Tell me about your home.\" (사는 집에 대해 말해 주세요.)",
    words: [
      { en: "apartment", pron: "아파트먼트", ko: "아파트", zh: "公寓" },
      { en: "living room", pron: "리빙 룸", ko: "거실", zh: "客厅" },
      { en: "bedroom", pron: "베드룸", ko: "침실, 방", zh: "卧室" },
      { en: "comfortable", pron: "컴프터블", ko: "편안한", zh: "舒服" },
      { en: "spend", pron: "스펜드", ko: "(시간을) 보내다", zh: "度过，花（时间）" }
    ],
    sentences: [
      { en: "I live in an apartment.", pron: "아이 리브 인 언 아파트먼트.", ko: "저는 아파트에 살아요.", kind: "행동", parts: "S:I|V:live|M:in an apartment" },
      { en: "There are three bedrooms.", pron: "데어 라 쓰리 베드룸즈.", ko: "방이 세 개 있어요.", kind: "상태", parts: "X:There|L:are|S:three bedrooms" },
      { en: "I spend a lot of time there.", pron: "아이 스펜드 얼랏 오브 타임 데어.", ko: "거기서 시간을 많이 보내요.", kind: "행동", parts: "S:I|V:spend|O:a lot of time|M:there" }
    ],
    challenge: { en: "My favorite place is the living room because it's comfortable.", pron: "마이 페이버릿 플레이스 이즈 더 리빙 룸 비코즈 잇츠 컴프터블.", ko: "가장 좋아하는 곳은 거실이에요. 편안하거든요.", kind: "상태", parts: "S:My favorite place|L:is|C:the living room|J:because|S:it|L:'s|C:comfortable" },
    grammar: "집 소개 <b>네 칸 틀</b> → ① 어떤 집: I live in <b>an</b> apartment. ② 무엇이 있는지: <b>There are</b> three bedrooms <b>and</b> a living room. ③ 가장 좋아하는 곳: My <b>favorite</b> place is ~. ④ 이유: <b>because</b> it's ~. Day 40의 동네 소개와 이어서 말하면 1분이 돼요. apartment는 모음 소리(아)로 시작해서 a가 아니라 <b>an</b>이에요. <b>comfortable</b>은 '컴프터블'로 세 조각으로 읽어요 (com·for·ta·ble을 다 읽지 않아요).",
    dialogue: [
      { who: "A", en: "Where do you live?", answer: "" },
      { who: "B", en: "I live in an ___.", answer: "apartment" },
      { who: "A", en: "How many ___ are there?", answer: "rooms" },
      { who: "B", en: "There are three ___ and a living room.", answer: "bedrooms" },
      { who: "A", en: "What is your favorite room?", answer: "" },
      { who: "B", en: "The living room. It's ___, so I spend a lot of time there.", answer: "comfortable" }
    ],
    quizLabel: "Day 82 복습 퀴즈",
    quiz: [
      { q: "'우리 가족은 다섯 명이에요'를 영어로?", a: "There are five members in my family." },
      { q: "'막내는 아주 귀여워요'를 영어로?", a: "My youngest is very cute." },
      { q: "'첫째 딸'을 영어로?", a: "my oldest daughter" }
    ]
  },
  {
    day: 84,
    title: "말하기 연습 ④ 하루 일과",
    situation: "질문: \"Tell me about your daily routine.\" (하루 일과를 말해 주세요.)",
    words: [
      { en: "routine", pron: "루틴", ko: "일과, 늘 하는 일", zh: "日常，惯例" },
      { en: "breakfast", pron: "브렉퍼스트", ko: "아침밥", zh: "早饭" },
      { en: "drop off", pron: "드롭 오프", ko: "데려다주다", zh: "送（到）" },
      { en: "housework", pron: "하우스워크", ko: "집안일", zh: "家务" },
      { en: "go to bed", pron: "고 투 베드", ko: "잠자리에 들다", zh: "上床睡觉" }
    ],
    sentences: [
      { en: "I usually get up at six thirty.", pron: "아이 유주얼리 겟 업 앳 식스 써티.", ko: "보통 6시 반에 일어나요.", kind: "행동", parts: "S:I|M:usually|V:get up|M:at six thirty" },
      { en: "I drop off my kids at school.", pron: "아이 드롭 오프 마이 키즈 앳 스쿨.", ko: "아이들을 학교에 데려다줘요.", kind: "행동", parts: "S:I|V:drop off|O:my kids|M:at school" },
      { en: "After that, I do the housework.", pron: "애프터 댓, 아이 두 더 하우스워크.", ko: "그다음에 집안일을 해요.", kind: "행동", parts: "M:After that|S:I|V:do|O:the housework" }
    ],
    challenge: { en: "I go to bed around eleven after studying English.", pron: "아이 고 투 베드 어라운드 일레븐 애프터 스터딩 잉글리시.", ko: "영어 공부를 한 뒤 11시쯤 자요.", kind: "행동", parts: "S:I|V:go to bed|M:around eleven|M:after studying English" },
    grammar: "일과는 <b>순서 말</b>로 이으면 길게 말할 수 있어요 → <b>First</b>(먼저) → <b>Then</b>(그다음) → <b>After that</b>(그 뒤에) → <b>Finally</b>(마지막으로). 늘 하는 일이라서 모두 <b>현재</b> 행동 틀이에요 (I get up / I drop off, Day 15). 시각 앞에는 <b>at</b> (Day 41), '~쯤'은 <b>around</b>. <b>drop off</b>(데려다주다)는 pick up(데리러 가다, Day 5)의 반대말이에요. 시간은 내 생활에 맞게 바꿔 말하세요.",
    dialogue: [
      { who: "A", en: "Tell me about your daily ___.", answer: "routine" },
      { who: "B", en: "I get up at six thirty and make ___.", answer: "breakfast" },
      { who: "A", en: "What do you do after that?", answer: "" },
      { who: "B", en: "I ___ off my kids at school.", answer: "drop" },
      { who: "A", en: "And in the afternoon?", answer: "" },
      { who: "B", en: "I do the ___. Then I study English.", answer: "housework" }
    ],
    quizLabel: "Day 83 복습 퀴즈",
    quiz: [
      { q: "'저는 아파트에 살아요'를 영어로?", a: "I live in an apartment." },
      { q: "'방이 세 개 있어요'를 영어로?", a: "There are three bedrooms." },
      { q: "apartment 앞에는 a일까요, an일까요?", a: "an (모음 소리로 시작해서)" }
    ]
  },
  {
    day: 85,
    title: "말하기 연습 ⑤ 취미와 여가",
    situation: "질문: \"What do you do in your free time?\" (여가 시간에 뭐 하세요?)",
    words: [
      { en: "be into", pron: "비 인투", ko: "~에 푹 빠져 있다", zh: "迷上" },
      { en: "yoga", pron: "요가", ko: "요가", zh: "瑜伽" },
      { en: "relax", pron: "릴랙스", ko: "편히 쉬다, 긴장을 풀다", zh: "放松" },
      { en: "stress", pron: "스트레스", ko: "스트레스", zh: "压力" },
      { en: "once a week", pron: "원스 어 위크", ko: "일주일에 한 번", zh: "一周一次" }
    ],
    sentences: [
      { en: "These days, I'm into yoga.", pron: "디즈 데이즈, 아임 인투 요가.", ko: "요즘 요가에 빠져 있어요.", kind: "상태", parts: "M:These days|S:I|L:'m|C:into yoga" },
      { en: "I do it once a week.", pron: "아이 두 잇 원스 어 위크.", ko: "일주일에 한 번 해요.", kind: "행동", parts: "S:I|V:do|O:it|M:once a week" },
      { en: "It helps me relax.", pron: "잇 헬프스 미 릴랙스.", ko: "긴장을 푸는 데 도움이 돼요.", kind: "행동", parts: "S:It|V:helps|O:me|V:relax" }
    ],
    challenge: { en: "I started it to feel less stress.", pron: "아이 스타티드 잇 투 필 레스 스트레스.", ko: "스트레스를 덜 받으려고 시작했어요.", kind: "행동", parts: "S:I|V:started|O:it|M:to feel less stress" },
    grammar: "취미 질문 <b>네 칸 틀</b> → ① 무엇: These days, <b>I'm into</b> ~. ② 얼마나 자주: <b>once / twice / three times a week</b>. ③ 왜 좋은지: It <b>helps me</b> ~. (Day 59) ④ 시작한 이유: I started it <b>to</b> ~. (Day 43) I'm into는 I like보다 '요즘 푹 빠졌다'는 느낌이 있어서 자연스럽게 들려요. yoga 자리에 내 취미를 넣으세요 → cooking, walking, reading. 자주 하는 횟수를 물을 때는 <b>How often</b> do you ~?",
    dialogue: [
      { who: "A", en: "What do you do in your free time?", answer: "" },
      { who: "B", en: "These days, I'm ___ yoga.", answer: "into" },
      { who: "A", en: "How often do you do it?", answer: "" },
      { who: "B", en: "___ a week, at home.", answer: "Once" },
      { who: "A", en: "Why do you like it?", answer: "" },
      { who: "B", en: "It helps me ___. I feel less stress.", answer: "relax" }
    ],
    quizLabel: "Day 84 복습 퀴즈",
    quiz: [
      { q: "'보통 6시 반에 일어나요'를 영어로?", a: "I usually get up at six thirty." },
      { q: "'아이들을 학교에 데려다줘요'를 영어로?", a: "I drop off my kids at school." },
      { q: "순서 말 네 개를 차례로 말해 보세요.", a: "First → Then → After that → Finally" }
    ]
  },
  {
    day: 86,
    title: "말하기 연습 ⑥ 기억에 남는 여행",
    situation: "질문: \"Tell me about a memorable trip.\" (기억에 남는 여행을 말해 주세요.)",
    words: [
      { en: "trip", pron: "트립", ko: "여행", zh: "旅行" },
      { en: "island", pron: "아일랜드", ko: "섬", zh: "岛" },
      { en: "beach", pron: "비치", ko: "해변", zh: "海滩" },
      { en: "memorable", pron: "메머러블", ko: "기억에 남는", zh: "难忘" },
      { en: "last year", pron: "래스트 이어", ko: "작년", zh: "去年" }
    ],
    sentences: [
      { en: "I went on a trip last year.", pron: "아이 웬트 온 어 트립 래스트 이어.", ko: "작년에 여행을 갔어요.", kind: "행동", parts: "S:I|V:went|M:on a trip|M:last year" },
      { en: "We stayed there for three days.", pron: "위 스테이드 데어 포 쓰리 데이즈.", ko: "거기서 사흘 동안 지냈어요.", kind: "행동", parts: "S:We|V:stayed|M:there|M:for three days" },
      { en: "The beach was really beautiful.", pron: "더 비치 워즈 리얼리 뷰티풀.", ko: "해변이 정말 아름다웠어요.", kind: "상태", parts: "S:The beach|L:was|C:really beautiful" }
    ],
    challenge: { en: "It was the most memorable trip of my life.", pron: "잇 워즈 더 모스트 메머러블 트립 오브 마이 라이프.", ko: "제 인생에서 가장 기억에 남는 여행이었어요.", kind: "상태", parts: "S:It|L:was|C:the most memorable trip|M:of my life" },
    grammar: "지난 경험 <b>네 칸 틀</b> → ① 언제·어디: I <b>went</b> to ~ last year. ② 얼마나: We <b>stayed</b> for ~ days. ③ 무엇을: We <b>went</b> to ~ and <b>ate</b> ~. ④ 느낌: It <b>was</b> ~. 가장 조심할 점은 <b>끝까지 과거로</b> 말하는 거예요. 중국어는 '去年'만 있으면 동사가 안 바뀌지만, 영어는 문장마다 동사를 바꿔야 해요 → Last year I go ❌ / Last year I <b>went</b> ⭕. <b>island</b>의 s는 소리가 나지 않아요 (아일랜드).",
    dialogue: [
      { who: "A", en: "Tell me about a memorable ___.", answer: "trip" },
      { who: "B", en: "I went to Jeju ___ year with my family.", answer: "last" },
      { who: "A", en: "What did you do there?", answer: "" },
      { who: "B", en: "We went to the ___ and ate fresh fish.", answer: "beach" },
      { who: "A", en: "How was it?", answer: "" },
      { who: "B", en: "It was the most ___ trip of my life.", answer: "memorable" }
    ],
    quizLabel: "Day 85 복습 퀴즈",
    quiz: [
      { q: "'요즘 요가에 빠져 있어요'를 영어로?", a: "These days, I'm into yoga." },
      { q: "'일주일에 한 번 해요'를 영어로?", a: "I do it once a week." },
      { q: "'얼마나 자주?'를 묻는 말은?", a: "How often ~?" }
    ]
  },
  {
    day: 87,
    title: "말하기 연습 ⑦ 둘 중 어느 쪽이 좋은지",
    situation: "질문: \"Do you prefer the city or the countryside?\" (도시와 시골 중 어디가 좋아요?)",
    words: [
      { en: "prefer", pron: "프리퍼", ko: "더 좋아하다", zh: "更喜欢" },
      { en: "countryside", pron: "컨트리사이드", ko: "시골", zh: "乡下" },
      { en: "crowded", pron: "크라우디드", ko: "붐비는", zh: "拥挤" },
      { en: "fresh", pron: "프레시", ko: "신선한, 맑은", zh: "新鲜" },
      { en: "air", pron: "에어", ko: "공기", zh: "空气" }
    ],
    sentences: [
      { en: "I prefer the city to the countryside.", pron: "아이 프리퍼 더 시티 투 더 컨트리사이드.", ko: "저는 시골보다 도시가 더 좋아요.", kind: "행동", parts: "S:I|V:prefer|O:the city|M:to the countryside" },
      { en: "The city is more convenient.", pron: "더 시티 이즈 모어 컨비니언트.", ko: "도시가 더 편리해요.", kind: "상태", parts: "S:The city|L:is|C:more convenient" },
      { en: "But the air is fresher there.", pron: "벗 디 에어 이즈 프레셔 데어.", ko: "하지만 공기는 거기가 더 맑아요.", kind: "상태", parts: "J:But|S:the air|L:is|C:fresher|M:there" }
    ],
    challenge: { en: "The city is crowded, but I like living here.", pron: "더 시티 이즈 크라우디드, 벗 아이 라이크 리빙 히어.", ko: "도시는 붐비지만 저는 여기 사는 게 좋아요.", kind: "상태 + 행동", parts: "S:The city|L:is|C:crowded|J:but|S:I|V:like|O:living here" },
    grammar: "둘 중 고르는 질문 <b>세 칸 틀</b> → ① 선택: <b>I prefer A to B.</b> ② 이유: A is <b>more</b> ~ / ~<b>er</b>. (Day 34의 비교) ③ 반대쪽 장점도 한마디: <b>But</b> B is ~. 반대쪽도 한 문장 말하면 답이 길어지고 균형 있게 들려요. prefer 뒤의 '~보다'는 than이 아니라 <b>to</b>예요 → prefer A <b>to</b> B ⭕ / prefer A than B ❌. I like A better than B.도 같은 뜻이에요.",
    dialogue: [
      { who: "A", en: "Do you ___ the city or the countryside?", answer: "prefer" },
      { who: "B", en: "I prefer the city. It's more convenient.", answer: "" },
      { who: "A", en: "What about the countryside?", answer: "" },
      { who: "B", en: "The ___ is fresher there.", answer: "air" },
      { who: "A", en: "Is the city too ___?", answer: "crowded" },
      { who: "B", en: "Yes, but I like ___ here.", answer: "living" }
    ],
    quizLabel: "Day 86 복습 퀴즈",
    quiz: [
      { q: "'작년에 여행을 갔어요'를 영어로?", a: "I went on a trip last year." },
      { q: "'거기서 사흘 동안 지냈어요'를 영어로?", a: "We stayed there for three days." },
      { q: "Last year I ( ) to Jeju. — go일까요, went일까요?", a: "went (지난 일은 끝까지 과거로)" }
    ]
  },
  {
    day: 88,
    title: "말하기 연습 ⑧ 내 의견 말하기",
    situation: "질문: \"Should kids use smartphones?\" (아이들이 스마트폰을 써도 될까요?)",
    words: [
      { en: "opinion", pron: "어피니언", ko: "의견", zh: "意见，看法" },
      { en: "agree", pron: "어그리", ko: "동의하다", zh: "同意" },
      { en: "smartphone", pron: "스마트폰", ko: "스마트폰", zh: "智能手机" },
      { en: "useful", pron: "유스풀", ko: "유용한", zh: "有用" },
      { en: "example", pron: "이그잼플", ko: "예, 보기", zh: "例子" }
    ],
    sentences: [
      { en: "In my opinion, they are useful.", pron: "인 마이 어피니언, 데이 아 유스풀.", ko: "제 생각에는 유용해요.", kind: "상태", parts: "M:In my opinion|S:they|L:are|C:useful" },
      { en: "For example, kids can study English.", pron: "포 이그잼플, 키즈 캔 스터디 잉글리시.", ko: "예를 들어 아이들이 영어를 공부할 수 있어요.", kind: "행동", parts: "M:For example|S:kids|A:can|V:study|O:English" },
      { en: "But I agree they need rules.", pron: "벗 아이 어그리 데이 니드 룰즈.", ko: "하지만 규칙이 필요하다는 데는 동의해요.", kind: "행동", parts: "J:But|S:I|V:agree|S:they|V:need|O:rules" }
    ],
    challenge: { en: "I think kids should use them for only one hour.", pron: "아이 띵크 키즈 슈드 유즈 뎀 포 온리 원 아워.", ko: "아이들은 한 시간만 써야 한다고 생각해요.", kind: "행동", parts: "S:I|V:think|S:kids|A:should|V:use|O:them|M:for only one hour" },
    grammar: "의견 질문은 <b>O-R-E 틀</b>로 대답해요 → <b>O</b>pinion(의견): <b>In my opinion</b>, ~ / <b>I think</b> ~. → <b>R</b>eason(이유): <b>because</b> ~. → <b>E</b>xample(예): <b>For example</b>, ~. 정답이 있는 질문이 아니라서 어느 쪽을 골라도 괜찮아요. 시험에서는 의견보다 <b>이유와 예를 말하는지</b>를 봐요. 상대 말에 찬성하면 <b>I agree with you.</b>, 반대하면 <b>I don't think so.</b> useful의 -ful은 Day 35의 beauti<b>ful</b>과 같은 꼬리예요.",
    dialogue: [
      { who: "A", en: "Should kids use smartphones? What's your ___?", answer: "opinion" },
      { who: "B", en: "In my opinion, they are ___.", answer: "useful" },
      { who: "A", en: "Why do you think so?", answer: "" },
      { who: "B", en: "For ___, kids can study English with them.", answer: "example" },
      { who: "A", en: "But kids use them too much.", answer: "" },
      { who: "B", en: "I ___ with you. They need rules.", answer: "agree" }
    ],
    quizLabel: "Day 87 복습 퀴즈",
    quiz: [
      { q: "'저는 시골보다 도시가 더 좋아요'를 영어로?", a: "I prefer the city to the countryside." },
      { q: "'도시가 더 편리해요'를 영어로?", a: "The city is more convenient." },
      { q: "prefer A ( ) B — than일까요, to일까요?", a: "to" }
    ]
  },
  {
    day: 89,
    title: "말하기 연습 ⑨ 역할극: 전화로 문의하기",
    situation: "과제: 영어 수업을 하는 곳에 전화해서 서너 가지를 물어보세요.",
    words: [
      { en: "information", pron: "인포메이션", ko: "정보", zh: "信息" },
      { en: "cost", pron: "코스트", ko: "비용이 들다", zh: "花费" },
      { en: "schedule", pron: "스케줄", ko: "일정, 시간표", zh: "时间表" },
      { en: "sign up", pron: "사인 업", ko: "등록하다, 신청하다", zh: "报名" },
      { en: "beginner", pron: "비기너", ko: "초보자", zh: "初学者" }
    ],
    sentences: [
      { en: "I'd like some information about your class.", pron: "아이드 라이크 썸 인포메이션 어바웃 유어 클래스.", ko: "수업에 대해 좀 알고 싶어요.", kind: "행동", parts: "S:I|V:'d like|O:some information|M:about your class" },
      { en: "How much does it cost?", pron: "하우 머치 더즈 잇 코스트?", ko: "비용이 얼마예요?", kind: "행동", parts: "O:How much|A:does|S:it|V:cost" },
      { en: "Is there a class for beginners?", pron: "이즈 데어 러 클래스 포 비기너즈?", ko: "초보자 수업이 있나요?", kind: "상태", parts: "L:Is|X:there|S:a class|M:for beginners" }
    ],
    challenge: { en: "How can I sign up for the class?", pron: "하우 캔 아이 사인 업 포 더 클래스?", ko: "수업은 어떻게 등록하나요?", kind: "행동", parts: "M:How|A:can|S:I|V:sign up|M:for the class" },
    grammar: "역할극 문제는 내가 <b>질문하는</b> 쪽이에요. 어떤 상황이든 <b>질문 세 개</b>를 준비해 두면 돼요 → ① 가격: <b>How much</b> does it cost? ② 시간: <b>When</b> is the class? / <b>What time</b> does it start? ③ 방법: <b>How can I</b> sign up? 시작은 <b>Hi. I'd like some information about</b> ~, 끝은 <b>Thank you for your help.</b> <b>information</b>은 셀 수 없어서 an information ❌ / informations ❌, some information ⭕ (advice와 같은 규칙).",
    dialogue: [
      { who: "A", en: "Hello. English Center.", answer: "" },
      { who: "B", en: "Hi. I'd like some ___ about your class.", answer: "information" },
      { who: "A", en: "Sure. What would you like to know?", answer: "" },
      { who: "B", en: "Is there a class for ___?", answer: "beginners" },
      { who: "A", en: "Yes, on Mondays. Here is the ___.", answer: "schedule" },
      { who: "B", en: "How much does it ___? And how can I sign up?", answer: "cost" }
    ],
    quizLabel: "Day 88 복습 퀴즈",
    quiz: [
      { q: "'제 생각에는 유용해요'를 영어로?", a: "In my opinion, they are useful." },
      { q: "'예를 들어'를 영어로?", a: "For example" },
      { q: "의견 대답 틀 O-R-E는 각각 무엇일까요?", a: "Opinion(의견) → Reason(이유) → Example(예)" }
    ]
  },
  {
    day: 90,
    title: "말이 막힐 때 쓰는 표현 + Day 81~89 총정리",
    situation: "대답이 바로 안 떠오르거나 질문을 못 알아들었을 때 침묵하지 않고 말해요.",
    words: [
      { en: "nervous", pron: "너버스", ko: "긴장한", zh: "紧张" },
      { en: "confident", pron: "칸피던트", ko: "자신 있는", zh: "有信心" },
      { en: "mean", pron: "민", ko: "의미하다", zh: "意思是" },
      { en: "actually", pron: "액추얼리", ko: "사실은", zh: "其实" },
      { en: "well", pron: "웰", ko: "음… (말을 시작할 때)", zh: "嗯…" }
    ],
    sentences: [
      { en: "Well, let me think.", pron: "웰, 렛 미 띵크.", ko: "음, 생각 좀 해 볼게요.", kind: "행동 (시키기)", parts: "X:Well|V:let|O:me|V:think" },
      { en: "Actually, I'm a little nervous.", pron: "액추얼리, 아임 어 리틀 너버스.", ko: "사실 조금 긴장돼요.", kind: "상태", parts: "M:Actually|S:I|L:'m|C:a little nervous" },
      { en: "Sorry, what does that mean?", pron: "쏘리, 왓 더즈 댓 민?", ko: "죄송한데 그게 무슨 뜻이에요?", kind: "행동", parts: "X:Sorry|O:what|A:does|S:that|V:mean" }
    ],
    challenge: { en: "I'm not confident, but I will try.", pron: "아임 낫 칸피던트, 벗 아이 윌 트라이.", ko: "자신은 없지만 해 볼게요.", kind: "상태 + 행동", parts: "S:I|L:'m not|C:confident|J:but|S:I|A:will|V:try" },
    grammar: "말하기에서 가장 나쁜 것은 틀리는 게 아니라 <b>침묵</b>이에요. 시간을 버는 말: <b>Well,</b> ~ / <b>Let me think.</b> / <b>That's a good question.</b> 못 알아들었을 때: <b>Sorry, what does ~ mean?</b> / Can you say that again? (Day 25)<br><b>한눈에 정리 (Day 81~89 대답 틀)</b> — 자기소개: 출신 → 하는 일 → 목표 · 가족: There are ~ → oldest / youngest · 집: There are ~ → favorite place → because · 일과: First → Then → After that → Finally · 취미: I'm into ~ → once a week → It helps me ~ · 여행: went → stayed → was (끝까지 과거) · 고르기: I prefer A to B → 이유 → But · 의견: Opinion → Reason → Example · 역할극: 가격 / 시간 / 방법 질문 세 개",
    dialogue: [
      { who: "A", en: "Are you ___ for the test?", answer: "ready" },
      { who: "B", en: "___, I'm a little nervous.", answer: "Actually" },
      { who: "A", en: "Don't worry. Tell me about your hobby.", answer: "" },
      { who: "B", en: "___, let me think. These days, I'm into yoga.", answer: "Well" },
      { who: "A", en: "Do you find it rewarding?", answer: "" },
      { who: "B", en: "Sorry, what does \"rewarding\" ___?", answer: "mean" }
    ],
    quizLabel: "Day 81~89 총복습 퀴즈",
    quiz: [
      { q: "(Day 81 · 자기소개) '제 소개를 할게요'를 영어로?", a: "Let me introduce myself." },
      { q: "(Day 84 · 일과) '아이들을 학교에 데려다줘요'를 영어로?", a: "I drop off my kids at school." },
      { q: "(Day 85 · 취미) '요즘 요가에 빠져 있어요'를 영어로?", a: "These days, I'm into yoga." },
      { q: "(Day 87 · 고르기) '저는 시골보다 도시가 더 좋아요'를 영어로?", a: "I prefer the city to the countryside." },
      { q: "(Day 88 · 의견) '제 생각에는 유용해요'를 영어로?", a: "In my opinion, they are useful." },
      { q: "(Day 89 · 역할극) '비용이 얼마예요?'를 영어로?", a: "How much does it cost?" }
    ]
  },
  {
    day: 91,
    title: "말하기 연습 ⑩ 사진 묘사하기",
    situation: "과제: \"Please describe this picture.\" (공원에 있는 가족 사진을 설명해 보세요.)",
    words: [
      { en: "picture", pron: "픽처", ko: "사진, 그림", zh: "图片，照片" },
      { en: "middle", pron: "미들", ko: "가운데", zh: "中间" },
      { en: "background", pron: "백그라운드", ko: "배경", zh: "背景" },
      { en: "sit", pron: "싯", ko: "앉다", zh: "坐" },
      { en: "hold", pron: "홀드", ko: "들고 있다, 잡다", zh: "拿着" }
    ],
    sentences: [
      { en: "This is a picture of a family.", pron: "디스 이즈 어 픽처 오브 어 패밀리.", ko: "이것은 한 가족의 사진이에요.", kind: "상태", parts: "S:This|L:is|C:a picture of a family" },
      { en: "A woman is sitting in the middle.", pron: "어 우먼 이즈 시팅 인 더 미들.", ko: "여자 한 명이 가운데 앉아 있어요.", kind: "상태 (하는 중)", parts: "S:A woman|V:is sitting|M:in the middle" },
      { en: "There are trees in the background.", pron: "데어 라 트리즈 인 더 백그라운드.", ko: "배경에 나무들이 있어요.", kind: "상태", parts: "X:There|L:are|S:trees|M:in the background" }
    ],
    challenge: { en: "The man on the left is holding a cup.", pron: "더 맨 온 더 레프트 이즈 홀딩 어 컵.", ko: "왼쪽 남자는 컵을 들고 있어요.", kind: "상태 (하는 중)", parts: "S:The man on the left|V:is holding|O:a cup" },
    grammar: "사진 묘사는 <b>큰 것에서 작은 것으로</b> 말해요 → ① 전체: <b>This is a picture of</b> ~. ② 사람과 행동: A woman <b>is sitting</b> ~. (Day 14의 '하는 중') ③ 주변: <b>There are</b> ~ in the background. (Day 31) 위치 말: <b>in the middle</b>(가운데) / <b>on the left</b>(왼쪽에) / <b>on the right</b>(오른쪽에) / <b>in the background</b>(배경에). 사진 속 행동은 항상 <b>is / are + ing</b>로 말해요. 연습: 폰에 있는 사진 한 장을 골라 세 문장으로 말해 보세요.",
    dialogue: [
      { who: "A", en: "Please describe this ___.", answer: "picture" },
      { who: "B", en: "This is a picture of a family in a park.", answer: "" },
      { who: "A", en: "What are they doing?", answer: "" },
      { who: "B", en: "A woman is sitting in the ___.", answer: "middle" },
      { who: "A", en: "What else can you see?", answer: "" },
      { who: "B", en: "There are trees in the ___.", answer: "background" }
    ],
    quizLabel: "Day 90 복습 퀴즈",
    quiz: [
      { q: "'음, 생각 좀 해 볼게요'를 영어로?", a: "Well, let me think." },
      { q: "'죄송한데 그게 무슨 뜻이에요?'를 영어로?", a: "Sorry, what does that mean?" },
      { q: "말하기에서 틀리는 것보다 더 나쁜 것은?", a: "침묵 (시간 버는 말을 쓰세요)" }
    ]
  },
  {
    day: 92,
    title: "말하기 연습 ⑪ 사진 보고 추측하기",
    situation: "과제: 사진 속 사람들의 기분과 상황을 추측해서 말해 보세요.",
    words: [
      { en: "seem", pron: "심", ko: "~인 것 같다", zh: "好像" },
      { en: "probably", pron: "프라버블리", ko: "아마", zh: "大概" },
      { en: "smile", pron: "스마일", ko: "미소 짓다, 웃다", zh: "微笑" },
      { en: "picnic", pron: "피크닉", ko: "소풍", zh: "野餐" },
      { en: "guess", pron: "게스", ko: "추측하다", zh: "猜" }
    ],
    sentences: [
      { en: "They seem to be having fun.", pron: "데이 심 투 비 해빙 펀.", ko: "즐거운 시간을 보내는 것 같아요.", kind: "행동", parts: "S:They|V:seem|C:to be having fun" },
      { en: "It's probably a weekend afternoon.", pron: "잇츠 프라버블리 어 위켄드 애프터눈.", ko: "아마 주말 오후일 거예요.", kind: "상태", parts: "S:It|L:'s|M:probably|C:a weekend afternoon" },
      { en: "Everyone in the picture is smiling.", pron: "에브리원 인 더 픽처 이즈 스마일링.", ko: "사진 속 모두가 웃고 있어요.", kind: "상태 (하는 중)", parts: "S:Everyone in the picture|V:is smiling" }
    ],
    challenge: { en: "I guess they are having a picnic.", pron: "아이 게스 데이 아 해빙 어 피크닉.", ko: "소풍을 하고 있는 것 같아요.", kind: "행동 + 상태 (하는 중)", parts: "S:I|V:guess|S:they|V:are having|O:a picnic" },
    grammar: "보이는 것을 다 말했으면 <b>추측</b>을 한두 문장 덧붙여요. 답이 훨씬 풍성해져요 → <b>They seem</b> + 상태 말 (They seem happy.) / <b>I guess</b> + 문장 / <b>It's probably</b> ~. / They <b>look</b> ~. (Day 48) 확실하지 않아도 돼요. 추측하는 말을 붙였기 때문에 틀려도 괜찮아요. <b>everyone</b>은 여러 명이지만 하나로 봐서 <b>is</b>를 써요 → Everyone <b>is</b> smiling ⭕ / Everyone are ❌",
    dialogue: [
      { who: "A", en: "How do the people look?", answer: "" },
      { who: "B", en: "Everyone is ___. They seem happy.", answer: "smiling" },
      { who: "A", en: "What are they doing?", answer: "" },
      { who: "B", en: "I ___ they are having a picnic.", answer: "guess" },
      { who: "A", en: "When was this picture taken?", answer: "" },
      { who: "B", en: "It's ___ a weekend afternoon.", answer: "probably" }
    ],
    quizLabel: "Day 91 복습 퀴즈",
    quiz: [
      { q: "'이것은 한 가족의 사진이에요'를 영어로?", a: "This is a picture of a family." },
      { q: "'배경에 나무들이 있어요'를 영어로?", a: "There are trees in the background." },
      { q: "사진 속 행동은 어떤 모양으로 말할까요?", a: "is / are + ing (A woman is sitting.)" }
    ]
  },
  {
    day: 93,
    title: "말하기 연습 ⑫ 처음 듣는 질문에 대답하기",
    situation: "질문: \"What do you think about electric cars?\" (준비 안 한 질문이 나왔어요.)",
    words: [
      { en: "let me see", pron: "렛 미 씨", ko: "어디 보자, 글쎄요", zh: "让我想想" },
      { en: "to be honest", pron: "투 비 아니스트", ko: "솔직히 말하면", zh: "说实话" },
      { en: "in my case", pron: "인 마이 케이스", ko: "제 경우에는", zh: "就我来说" },
      { en: "hard to say", pron: "하드 투 쎄이", ko: "말하기 어렵다", zh: "很难说" },
      { en: "anyway", pron: "애니웨이", ko: "어쨌든", zh: "反正，总之" }
    ],
    sentences: [
      { en: "That's a good question.", pron: "댓츠 어 굿 퀘스천.", ko: "좋은 질문이네요.", kind: "상태", parts: "S:That|L:'s|C:a good question" },
      { en: "To be honest, I'm not sure.", pron: "투 비 아니스트, 아임 낫 슈어.", ko: "솔직히 잘 모르겠어요.", kind: "상태", parts: "M:To be honest|S:I|L:'m not|C:sure" },
      { en: "In my case, I usually walk.", pron: "인 마이 케이스, 아이 유주얼리 워크.", ko: "제 경우에는 보통 걸어 다녀요.", kind: "행동", parts: "M:In my case|S:I|M:usually|V:walk" }
    ],
    challenge: { en: "I've never thought about it, but I'll try.", pron: "아이브 네버 쏘트 어바웃 잇, 벗 아일 트라이.", ko: "생각해 본 적은 없지만 말해 볼게요.", kind: "have + 과거분사 + 행동", parts: "S:I|A:'ve|M:never|V:thought|M:about it|J:but|S:I|A:'ll|V:try" },
    grammar: "모르는 주제가 나와도 <b>세 걸음</b>으로 대답할 수 있어요 → ① 시간 벌기: <b>That's a good question.</b> / <b>Let me see.</b> ② 솔직하게: <b>To be honest</b>, I'm not sure. / It's <b>hard to say</b>. ③ <b>내 이야기로 끌고 오기</b>: <b>In my case</b>, I ~. 큰 주제(전기차, 환경)를 물어도 내 생활 이야기(저는 보통 걸어 다녀요)로 대답하면 돼요. 마무리는 <b>Anyway</b>, I think ~. honest의 h는 소리가 나지 않아요 (아니스트).",
    dialogue: [
      { who: "A", en: "What do you think about electric cars?", answer: "" },
      { who: "B", en: "Hmm, that's a good ___.", answer: "question" },
      { who: "A", en: "Take your time.", answer: "" },
      { who: "B", en: "To be ___, I'm not sure.", answer: "honest" },
      { who: "A", en: "That's okay. How about you?", answer: "" },
      { who: "B", en: "In my ___, I usually walk or take the bus.", answer: "case" }
    ],
    quizLabel: "Day 92 복습 퀴즈",
    quiz: [
      { q: "'즐거운 시간을 보내는 것 같아요'를 영어로?", a: "They seem to be having fun." },
      { q: "'아마 주말 오후일 거예요'를 영어로?", a: "It's probably a weekend afternoon." },
      { q: "Everyone 뒤에는 is일까요, are일까요?", a: "is (Everyone is smiling.)" }
    ]
  },
  {
    day: 94,
    title: "복습 ① 상태 / 행동과 세 가지 시간",
    situation: "지금까지 배운 뼈대를 한 장으로 정리하고, 같은 문장을 어제·오늘·내일로 바꿔 말해요.",
    words: [
      { en: "sentence", pron: "센텐스", ko: "문장", zh: "句子" },
      { en: "verb", pron: "버브", ko: "동사", zh: "动词" },
      { en: "past", pron: "패스트", ko: "과거", zh: "过去" },
      { en: "present", pron: "프레즌트", ko: "현재", zh: "现在" },
      { en: "future", pron: "퓨처", ko: "미래", zh: "未来，将来" }
    ],
    sentences: [
      { en: "I was busy yesterday.", pron: "아이 워즈 비지 예스터데이.", ko: "어제 바빴어요.", kind: "상태", parts: "S:I|L:was|C:busy|M:yesterday" },
      { en: "I'm busy today.", pron: "아임 비지 투데이.", ko: "오늘 바빠요.", kind: "상태", parts: "S:I|L:'m|C:busy|M:today" },
      { en: "I will be busy tomorrow.", pron: "아이 윌 비 비지 투모로.", ko: "내일 바쁠 거예요.", kind: "상태", parts: "S:I|A:will|L:be|C:busy|M:tomorrow" }
    ],
    challenge: { en: "I worked yesterday, I work today, and I will work tomorrow.", pron: "아이 워크트 예스터데이, 아이 워크 투데이, 앤 아이 윌 워크 투모로.", ko: "어제 일했고, 오늘 일하고, 내일도 일할 거예요.", kind: "행동", parts: "S:I|V:worked|M:yesterday|S:I|V:work|M:today|J:and|S:I|A:will|V:work|M:tomorrow" },
    grammar: "영어 문장은 항상 두 가지를 골라요: <b>상태인가 행동인가</b>, 그리고 <b>언제인가</b>.<br><b>상태</b> — 과거: was / were · 현재: am / are / is · 미래: will be · 아니에요: wasn't / am not / won't be · 질문: Were you? / Are you? / Will you be?<br><b>행동</b> — 과거: worked · 현재: work(s) · 미래: will work · 아니에요: didn't work / don't work / won't work · 질문: Did you work? / Do you work? / Will you work?<br>오늘 연습: 아무 문장이나 하나 골라서 어제 · 오늘 · 내일로 바꿔 말해 보세요. 이 표가 입에서 바로 나오면 100일의 뼈대는 완성이에요.",
    dialogue: [
      { who: "A", en: "Were you busy yesterday?", answer: "" },
      { who: "B", en: "Yes, I ___ very busy.", answer: "was" },
      { who: "A", en: "___ your daughter like English?", answer: "Does" },
      { who: "B", en: "Yes, but she ___ like math.", answer: "doesn't" },
      { who: "A", en: "What will you do tomorrow?", answer: "" },
      { who: "B", en: "I ___ stay home and rest.", answer: "will" }
    ],
    quizLabel: "Day 93 복습 퀴즈",
    quiz: [
      { q: "'좋은 질문이네요'를 영어로?", a: "That's a good question." },
      { q: "'솔직히 잘 모르겠어요'를 영어로?", a: "To be honest, I'm not sure." },
      { q: "모르는 주제가 나오면 어디로 끌고 오면 될까요?", a: "내 이야기로 (In my case, ~)" }
    ]
  },
  {
    day: 95,
    title: "복습 ② 중국어 화자가 자주 틀리는 네 가지",
    situation: "말할 때 자주 빠뜨리는 네 가지를 찾아서 고쳐요.",
    words: [
      { en: "he", pron: "히", ko: "그 (남자)", zh: "他" },
      { en: "she", pron: "쉬", ko: "그녀 (여자)", zh: "她" },
      { en: "his", pron: "히즈", ko: "그의", zh: "他的" },
      { en: "her", pron: "허", ko: "그녀의, 그녀를", zh: "她的，她" },
      { en: "last week", pron: "래스트 위크", ko: "지난주", zh: "上周" }
    ],
    sentences: [
      { en: "He is my husband.", pron: "히 이즈 마이 허즈번드.", ko: "그는 제 남편이에요.", kind: "상태", parts: "S:He|L:is|C:my husband" },
      { en: "She loves her school.", pron: "쉬 러브즈 허 스쿨.", ko: "아이는 자기 학교를 아주 좋아해요.", kind: "행동", parts: "S:She|V:loves|O:her school" },
      { en: "He went there last week.", pron: "히 웬트 데어 래스트 위크.", ko: "그는 지난주에 거기 갔어요.", kind: "행동", parts: "S:He|V:went|M:there|M:last week" }
    ],
    challenge: { en: "My daughter has two friends, and she likes them.", pron: "마이 도터 해즈 투 프렌즈, 앤 쉬 라익스 뎀.", ko: "딸은 친구가 둘 있고, 그 친구들을 좋아해요.", kind: "행동", parts: "S:My daughter|V:has|O:two friends|J:and|S:she|V:likes|O:them" },
    grammar: "중국어에는 없어서 말할 때 자주 빠지는 네 가지예요. ① <b>he / she</b>: 중국어는 둘 다 'tā'라서 섞여요. 남자는 he, 여자는 she → My husband … <b>he</b> / My daughter … <b>she</b>. ② <b>She의 s</b>: She like ❌ / She like<b>s</b> ⭕. ③ <b>과거 모양</b>: '上周'가 있어도 동사를 바꿔요 → He go last week ❌ / He <b>went</b> ⭕. ④ <b>여럿의 s</b>: two friend ❌ / two friend<b>s</b> ⭕. 한꺼번에 다 고치려 하지 말고, 녹음을 들으면서 <b>한 번에 하나씩</b>만 확인하세요. 틀려도 뜻은 통하니까 말을 멈추지 않는 것이 먼저예요.",
    dialogue: [
      { who: "A", en: "Who is that man?", answer: "" },
      { who: "B", en: "___ is my husband.", answer: "He" },
      { who: "A", en: "Where did he go ___ week?", answer: "last" },
      { who: "B", en: "He ___ to Busan.", answer: "went" },
      { who: "A", en: "Does your daughter like school?", answer: "" },
      { who: "B", en: "Yes, ___ loves her school.", answer: "she" }
    ],
    quizLabel: "Day 94 복습 퀴즈",
    quiz: [
      { q: "'어제 바빴어요'를 영어로?", a: "I was busy yesterday." },
      { q: "'내일 바쁠 거예요'를 영어로?", a: "I will be busy tomorrow." },
      { q: "문장을 만들기 전에 고르는 두 가지는?", a: "상태인가 행동인가 / 언제인가" }
    ]
  },
  {
    day: 96,
    title: "모의 테스트 ① 나와 가족",
    situation: "질문 세 개에 각각 30초씩 대답하고 녹음해요. ① Please introduce yourself. ② Please describe your family. ③ What do you do in your free time?",
    words: [
      { en: "test", pron: "테스트", ko: "시험", zh: "考试，测试" },
      { en: "begin", pron: "비긴", ko: "시작하다", zh: "开始" },
      { en: "describe", pron: "디스크라이브", ko: "묘사하다, 설명하다", zh: "描述" },
      { en: "finally", pron: "파이널리", ko: "마지막으로", zh: "最后" },
      { en: "that's all", pron: "댓츠 올", ko: "이상입니다", zh: "就这些" }
    ],
    sentences: [
      { en: "First, let me talk about my family.", pron: "퍼스트, 렛 미 토크 어바웃 마이 패밀리.", ko: "먼저 가족 이야기를 할게요.", kind: "행동 (시키기)", parts: "M:First|V:let|O:me|V:talk|M:about my family" },
      { en: "Finally, I enjoy cooking with my kids.", pron: "파이널리, 아이 인조이 쿠킹 위드 마이 키즈.", ko: "마지막으로, 저는 아이들과 요리하는 걸 즐겨요.", kind: "행동", parts: "M:Finally|S:I|V:enjoy|O:cooking|M:with my kids" },
      { en: "That's all. Thank you.", pron: "댓츠 올. 땡큐.", ko: "이상입니다. 감사합니다.", kind: "상태", parts: "S:That|L:'s|C:all|X:Thank you" }
    ],
    challenge: { en: "Could you say the question one more time, please?", pron: "쿠 쥬 쎄이 더 퀘스천 원 모어 타임, 플리즈?", ko: "질문을 한 번만 더 말씀해 주시겠어요?", kind: "행동", parts: "A:Could|S:you|V:say|O:the question|M:one more time|X:please" },
    grammar: "<b>모의 테스트 하는 법</b> → ① 위의 질문 세 개를 🔊로 듣거나 소리 내어 읽어요. ② 질문마다 <b>30초</b>씩 대답하면서 폰으로 <b>녹음</b>해요. ③ 들으면서 세 가지만 확인해요: 침묵이 길지 않았는지 / 세 문장 이상 말했는지 / 끝을 맺었는지. 쓸 틀은 Day 81(자기소개), Day 82(가족), Day 85(취미)예요. 대답의 시작과 끝을 정해 두면 안정돼요 → 시작: <b>First</b>, let me talk about ~. / 끝: <b>That's all. Thank you.</b> 점수보다 <b>끝까지 말한 것</b>이 오늘의 성공이에요.",
    dialogue: [
      { who: "A", en: "Let's ___ the test. Please introduce yourself.", answer: "begin" },
      { who: "B", en: "Let me introduce myself. I'm originally from China.", answer: "" },
      { who: "A", en: "Please ___ your family.", answer: "describe" },
      { who: "B", en: "First, there are five members in my family.", answer: "" },
      { who: "A", en: "What do you do in your free time?", answer: "" },
      { who: "B", en: "___, I enjoy cooking with my kids. That's all.", answer: "Finally" }
    ],
    quizLabel: "Day 95 복습 퀴즈",
    quiz: [
      { q: "'아이는 자기 학교를 아주 좋아해요'를 영어로?", a: "She loves her school." },
      { q: "'그는 지난주에 거기 갔어요'를 영어로?", a: "He went there last week." },
      { q: "'친구 둘'은 two friend일까요, two friends일까요?", a: "two friends" }
    ]
  },
  {
    day: 97,
    title: "모의 테스트 ② 경험과 의견",
    situation: "질문 세 개에 각각 40초씩 대답하고 녹음해요. ① Tell me about a challenge you had. ② Tell me about a memorable trip. ③ Do you prefer the city or the countryside?",
    words: [
      { en: "challenge", pron: "챌린지", ko: "어려움, 도전", zh: "挑战" },
      { en: "experience", pron: "익스피리언스", ko: "경험", zh: "经验，经历" },
      { en: "at first", pron: "앳 퍼스트", ko: "처음에는", zh: "起初" },
      { en: "little by little", pron: "리틀 바이 리틀", ko: "조금씩", zh: "一点一点地" },
      { en: "get better", pron: "겟 베터", ko: "나아지다", zh: "变好" }
    ],
    sentences: [
      { en: "At first, it was very difficult.", pron: "앳 퍼스트, 잇 워즈 베리 디피컬트.", ko: "처음에는 아주 어려웠어요.", kind: "상태", parts: "M:At first|S:it|L:was|C:very difficult" },
      { en: "But I practiced little by little.", pron: "벗 아이 프랙티스트 리틀 바이 리틀.", ko: "하지만 조금씩 연습했어요.", kind: "행동", parts: "J:But|S:I|V:practiced|M:little by little" },
      { en: "Now my English is getting better.", pron: "나우 마이 잉글리시 이즈 게팅 베터.", ko: "지금은 영어가 나아지고 있어요.", kind: "상태 (하는 중)", parts: "M:Now|S:my English|V:is getting|C:better" }
    ],
    challenge: { en: "It was a big challenge, but a good experience.", pron: "잇 워즈 어 빅 챌린지, 벗 어 굿 익스피리언스.", ko: "큰 도전이었지만 좋은 경험이었어요.", kind: "상태", parts: "S:It|L:was|C:a big challenge|J:but|C:a good experience" },
    grammar: "'어려웠던 경험'을 묻는 질문은 <b>세 칸 틀</b>로 대답해요 → ① 처음: <b>At first</b>, it was ~. (과거) ② 내가 한 일: <b>But</b> I ~ed. (과거) ③ 지금: <b>Now</b> ~ is getting better. (현재) 영어 공부한 이야기를 그대로 쓰면 돼요. ②번 질문은 Day 86 틀, ③번 질문은 Day 87 틀을 쓰세요. 오늘은 질문마다 <b>40초</b>로 늘려요. <b>get better</b>는 '나아지다'예요 → My English is getting better. / Get well soon!(빨리 나으세요)",
    dialogue: [
      { who: "A", en: "Tell me about a ___ you had.", answer: "challenge" },
      { who: "B", en: "Learning English. At ___, it was very difficult.", answer: "first" },
      { who: "A", en: "What did you do?", answer: "" },
      { who: "B", en: "I practiced little by ___ every day.", answer: "little" },
      { who: "A", en: "How is it now?", answer: "" },
      { who: "B", en: "Now my English is getting ___.", answer: "better" }
    ],
    quizLabel: "Day 96 복습 퀴즈",
    quiz: [
      { q: "'먼저 가족 이야기를 할게요'를 영어로?", a: "First, let me talk about my family." },
      { q: "'이상입니다. 감사합니다'를 영어로?", a: "That's all. Thank you." },
      { q: "녹음을 들으면서 확인할 세 가지는?", a: "침묵이 길지 않았는지 / 세 문장 이상인지 / 끝을 맺었는지" }
    ]
  },
  {
    day: 98,
    title: "2분 스피치 준비 ① 시작 부분",
    situation: "Day 100에 할 '나의 영어 100일' 스피치의 첫 부분을 만들어요.",
    words: [
      { en: "speech", pron: "스피치", ko: "발표, 연설", zh: "演讲" },
      { en: "topic", pron: "토픽", ko: "주제", zh: "主题" },
      { en: "share", pron: "셰어", ko: "나누다, 들려주다", zh: "分享" },
      { en: "journey", pron: "저니", ko: "여정, 긴 여행", zh: "旅程" },
      { en: "decide", pron: "디사이드", ko: "결심하다, 정하다", zh: "决定" }
    ],
    sentences: [
      { en: "Today, I want to share my story.", pron: "투데이, 아이 원 투 셰어 마이 스토리.", ko: "오늘 제 이야기를 들려드리고 싶어요.", kind: "행동", parts: "M:Today|S:I|V:want|O:to share my story" },
      { en: "I decided to learn English this year.", pron: "아이 디사이디드 투 런 잉글리시 디스 이어.", ko: "올해 영어를 배우기로 결심했어요.", kind: "행동", parts: "S:I|V:decided|O:to learn English|M:this year" },
      { en: "It was a long journey.", pron: "잇 워즈 어 롱 저니.", ko: "긴 여정이었어요.", kind: "상태", parts: "S:It|L:was|C:a long journey" }
    ],
    challenge: { en: "The topic of my speech is my 100 days of English.", pron: "더 토픽 오브 마이 스피치 이즈 마이 원 헌드레드 데이즈 오브 잉글리시.", ko: "제 발표 주제는 저의 영어 100일이에요.", kind: "상태", parts: "S:The topic of my speech|L:is|C:my 100 days of English" },
    grammar: "2분 스피치는 <b>세 덩어리</b>예요 → <b>시작</b>(인사 + 주제) / <b>가운데</b>(왜 시작했나, 어려웠던 점, 달라진 점) / <b>끝</b>(고마운 사람 + 앞으로의 다짐). 오늘은 <b>시작</b> 세 문장을 만들어요 → ① Hello, everyone. ② <b>Today, I want to share</b> my story. ③ <b>I decided to</b> learn English <b>because</b> ~. ③번의 because 뒤에는 나의 진짜 이유를 넣으세요 (예: because I wanted to show my daughter). 종이에 써서 냉장고에 붙여 두고 하루 세 번 소리 내어 읽어요. decide <b>to</b> + 동사는 want to와 같은 모양이에요.",
    dialogue: [
      { who: "A", en: "What is the ___ of your speech?", answer: "topic" },
      { who: "B", en: "My 100 days of English.", answer: "" },
      { who: "A", en: "How will you start?", answer: "" },
      { who: "B", en: "\"Today, I want to ___ my story.\"", answer: "share" },
      { who: "A", en: "Good. Why did you start?", answer: "" },
      { who: "B", en: "I ___ to learn English for my daughter.", answer: "decided" }
    ],
    quizLabel: "Day 97 복습 퀴즈",
    quiz: [
      { q: "'처음에는 아주 어려웠어요'를 영어로?", a: "At first, it was very difficult." },
      { q: "'지금은 영어가 나아지고 있어요'를 영어로?", a: "Now my English is getting better." },
      { q: "경험 대답 세 칸 틀은?", a: "At first → But → Now" }
    ]
  },
  {
    day: 99,
    title: "2분 스피치 준비 ② 가운데와 끝",
    situation: "스피치의 가운데(어려웠던 점, 달라진 점)와 마지막 인사를 만들어요.",
    words: [
      { en: "thanks to", pron: "땡스 투", ko: "~ 덕분에", zh: "多亏" },
      { en: "keep", pron: "킵", ko: "계속하다", zh: "坚持，继续" },
      { en: "grow", pron: "그로", ko: "자라다, 성장하다", zh: "成长" },
      { en: "support", pron: "서포트", ko: "응원, 응원하다", zh: "支持" },
      { en: "listen", pron: "리슨", ko: "듣다", zh: "听" }
    ],
    sentences: [
      { en: "Thanks to you, I didn't give up.", pron: "땡스 투 유, 아이 디든트 기브 업.", ko: "여러분 덕분에 포기하지 않았어요.", kind: "행동", parts: "M:Thanks to you|S:I|A:didn't|V:give up" },
      { en: "I will keep studying every day.", pron: "아이 윌 킵 스터딩 에브리 데이.", ko: "매일 계속 공부할 거예요.", kind: "행동", parts: "S:I|A:will|V:keep|O:studying|M:every day" },
      { en: "Thank you for listening.", pron: "땡큐 포 리스닝.", ko: "들어 주셔서 감사합니다.", kind: "표현", parts: "X:Thank you|M:for listening" }
    ],
    challenge: { en: "I want to grow together with my daughter.", pron: "아이 원 투 그로 투게더 위드 마이 도터.", ko: "딸과 함께 성장하고 싶어요.", kind: "행동", parts: "S:I|V:want|O:to grow together with my daughter" },
    grammar: "<b>가운데</b>는 Day 97의 틀을 그대로 써요 → <b>At first</b>, it was difficult. <b>But</b> I studied ten minutes every day. <b>Now</b> I can ~. (Now I can 뒤에 지금 할 수 있게 된 것을 넣으세요.) <b>끝</b>은 세 문장 → ① 고마움: <b>Thanks to</b> my family, I didn't give up. / Thank you for your <b>support</b>. ② 다짐: I will <b>keep</b> study<b>ing</b>. ③ 인사: <b>Thank you for listening.</b> keep 뒤의 동사는 <b>ing</b> 모양이에요 (enjoy와 같아요). listen의 t는 소리가 나지 않아요 (리슨).",
    dialogue: [
      { who: "A", en: "How will you finish your speech?", answer: "" },
      { who: "B", en: "\"___ to my family, I didn't give up.\"", answer: "Thanks" },
      { who: "A", en: "That's nice. And then?", answer: "" },
      { who: "B", en: "\"I will ___ studying every day.\"", answer: "keep" },
      { who: "A", en: "And the last line?", answer: "" },
      { who: "B", en: "\"Thank you for ___.\"", answer: "listening" }
    ],
    quizLabel: "Day 98 복습 퀴즈",
    quiz: [
      { q: "'오늘 제 이야기를 들려드리고 싶어요'를 영어로?", a: "Today, I want to share my story." },
      { q: "'올해 영어를 배우기로 결심했어요'를 영어로?", a: "I decided to learn English this year." },
      { q: "2분 스피치의 세 덩어리는?", a: "시작 → 가운데 → 끝" }
    ]
  },
  {
    day: 100,
    title: "졸업: 나의 영어 100일 스피치",
    situation: "가족 앞에서, 특히 딸 앞에서 2분 스피치를 해요. 100일을 끝낸 날이에요.",
    words: [
      { en: "congratulations", pron: "컨그래출레이션즈", ko: "축하해요", zh: "恭喜" },
      { en: "habit", pron: "해빗", ko: "습관", zh: "习惯" },
      { en: "step", pron: "스텝", ko: "걸음, 단계", zh: "步" },
      { en: "continue", pron: "컨티뉴", ko: "계속하다", zh: "继续" },
      { en: "achieve", pron: "어치브", ko: "이루다", zh: "实现，达成" }
    ],
    sentences: [
      { en: "I studied English for 100 days.", pron: "아이 스터디드 잉글리시 포 원 헌드레드 데이즈.", ko: "100일 동안 영어를 공부했어요.", kind: "행동", parts: "S:I|V:studied|O:English|M:for 100 days" },
      { en: "It became my daily habit.", pron: "잇 비케임 마이 데일리 해빗.", ko: "매일 하는 습관이 되었어요.", kind: "행동", parts: "S:It|V:became|C:my daily habit" },
      { en: "This is just the first step.", pron: "디스 이즈 저스트 더 퍼스트 스텝.", ko: "이것은 첫걸음일 뿐이에요.", kind: "상태", parts: "S:This|L:is|M:just|C:the first step" }
    ],
    challenge: { en: "I did it, and I will continue.", pron: "아이 디드 잇, 앤 아이 윌 컨티뉴.", ko: "해냈어요. 그리고 계속할 거예요.", kind: "행동", parts: "S:I|V:did|O:it|J:and|S:I|A:will|V:continue" },
    grammar: "<b>스피치 전체 틀</b>이에요. 굵은 곳 뒤를 내 이야기로 바꾸세요.<br>Hello, everyone. Today, I want to share my story. <b>I decided to learn English because</b> ~. At first, it was very difficult. But I studied ten minutes every day. I studied English for 100 days, and it became my daily habit. <b>Now I can</b> ~. Thanks to my family, I didn't give up. This is just the first step. I will keep studying, and I want to grow together with my daughter. Thank you for listening.<br><b>한눈에 정리 (Day 91~99)</b> — 사진: This is a picture of ~ / is ~ing / in the background · 추측: They seem ~ / I guess ~ · 모르는 질문: That's a good question → In my case · 뼈대: 상태 / 행동 × 과거 / 현재 / 미래 · 조심: he / she, She의 s, 과거 모양, 여럿의 s · 경험: At first → But → Now<br>100일 동안 단어 500개와 문장 400개를 소리 내어 읽었어요. 여기까지 온 것은 매일 10분을 지킨 결과예요. <b>Congratulations!</b>",
    dialogue: [
      { who: "A", en: "___! You finished 100 days.", answer: "Congratulations" },
      { who: "B", en: "Thank you. I can't believe it.", answer: "" },
      { who: "A", en: "How do you feel?", answer: "" },
      { who: "B", en: "I'm proud. It became my daily ___.", answer: "habit" },
      { who: "A", en: "What's next?", answer: "" },
      { who: "B", en: "This is just the first ___. I will continue.", answer: "step" }
    ],
    quizLabel: "Day 91~99 총복습 퀴즈",
    quiz: [
      { q: "(Day 91 · 사진) '배경에 나무들이 있어요'를 영어로?", a: "There are trees in the background." },
      { q: "(Day 92 · 추측) '아마 주말 오후일 거예요'를 영어로?", a: "It's probably a weekend afternoon." },
      { q: "(Day 93 · 모르는 질문) '솔직히 잘 모르겠어요'를 영어로?", a: "To be honest, I'm not sure." },
      { q: "(Day 97 · 경험) '지금은 영어가 나아지고 있어요'를 영어로?", a: "Now my English is getting better." },
      { q: "(Day 98 · 스피치) '오늘 제 이야기를 들려드리고 싶어요'를 영어로?", a: "Today, I want to share my story." },
      { q: "(Day 99 · 스피치) '들어 주셔서 감사합니다'를 영어로?", a: "Thank you for listening." }
    ]
  }
];
